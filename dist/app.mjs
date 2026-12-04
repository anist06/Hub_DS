import { classifyIntent } from './intent.mjs';
import { initDiscovery } from './discover.mjs';
import { courses, tracks } from './knowledge.mjs';
import { canAdvance, difficulties, nextCards, quizPool, readProgress, record, xp } from './engine.mjs';

const byId = id => document.getElementById(id);
let progress = readProgress(localStorage);
let course = courses[0];
let mode = 'card';
let queue;
let index;
let remediation;
let sessionCorrect;
let sessionXp;
let quizLevel = 1;
let freeSession;
let generatedQuiz = false;
let generationReport;
const generation = await fetch('/api/quiz/status', {signal:AbortSignal.timeout(2500)})
  .then(response => response.ok ? response.json() : {})
  .catch(() => ({}));

function node(tag, value, parent, className) {
  const element = document.createElement(tag);
  element.textContent = value;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

function button(label, parent, action, primary = false) {
  const element = node('button', label, parent, primary ? 'primary' : undefined);
  element.type = 'button';
  element.addEventListener('click', action);
  return element;
}

function start(activity, questions = null) {
  mode = activity;
  queue = activity === 'card' ? nextCards(course, progress) : questions;
  if (!questions) {
    generatedQuiz = false;
    generationReport = undefined;
  }
  index = 0;
  remediation = false;
  sessionCorrect = 0;
  sessionXp = 0;
  byId('status').textContent = '';
  render();
}

function navigation() {
  const total = courses.reduce((sum,item) => sum + xp(progress,item.id),0);
  byId('level').textContent = 1 + Math.floor(total / 100);
  byId('total-xp').textContent = String(total);
  byId('review-count').textContent = Object.values(progress.cards).filter(card => !card.correct).length;
  byId('level-progress').value = total % 100;
  byId('level-label').textContent = (100 - total % 100) + ' XP avant le prochain niveau';
  const disciplines = byId('tracks');
  for (const [position, track] of tracks.entries()) {
    let entry = disciplines.children[position];
    if (!entry) {
      entry = button(track.title, disciplines, () => {
        course = courses.find(item => item.track === track.id);
        start(mode);
      });
    }
    entry.setAttribute('aria-pressed', course.track === track.id);
  }

  const nav = byId('courses');
  if (nav.dataset.track !== course.track) {
    nav.replaceChildren();
    nav.dataset.track = course.track;
  }
  for (const [position, item] of courses.filter(item => item.track === course.track).entries()) {
    let entry = nav.children[position];
    if (!entry) {
      entry = button(item.title, nav, () => { course = item; start(mode); });
      node('small', '', entry);
    }
    entry.lastElementChild.textContent = xp(progress,item.id) + ' XP';
    entry.setAttribute('aria-pressed', course.id === item.id);
  }
  byId('week').textContent = course.week ? course.subject + ' · semaine ' + course.week : tracks.find(track => track.id === course.track).title;
  byId('course-title').textContent = course.title;
  byId('xp').textContent = xp(progress,course.id) + ' XP';
  byId('cards').setAttribute('aria-pressed', mode === 'card');
  byId('quiz').setAttribute('aria-pressed', mode === 'quiz');
}

function save(card, activity, correct) {
  const result = record(progress,course.id,card.id,activity,correct);
  progress = result.state;
  sessionCorrect += Number(correct);
  sessionXp += result.gained;
  let status = result.gained ? '+' + result.gained + ' XP' : correct ? 'Révision enregistrée' : 'Notion à retravailler';
  try { localStorage.setItem('hub-revision-v1',JSON.stringify(progress)); }
  catch { status += ' · progression disponible pour cette session'; }
  const feedback = byId('status');
  feedback.replaceChildren();
  node('span',status,feedback,result.gained ? 'xp-gain' : undefined);
  navigation();
}

function showTrace(report, panel) {
  if (!report?.trace?.length) return;
  const details = node('details','',panel,'generation-trace');
  node('summary','Trace de génération et de contrôle',details);
  for (const step of report.trace) {
    node('p','Tentative ' + step.attempt + ' · ' + (step.review?.status ?? step.check ?? 'en cours'),details);
    if (step.review?.feedback) node('p',step.review.feedback,details);
    const hits = step.passages.flatMap(entry => entry.retrieved.map(hit => entry.anchor + ' → ' + hit.id + ' (' + hit.score.toFixed(2) + ')'));
    if (hits.length) node('p','Recherche BM25 · ' + hits.join(' · '),details,'source');
  }
  if (report.metrics) {
    const {elapsedMs,inputTokens,outputTokens} = report.metrics;
    node('p',elapsedMs + ' ms · tokens entrée/sortie : ' + (inputTokens ?? '?') + ' / ' + (outputTokens ?? '?'),details,'source');
  }
}

function configureQuiz(panel, suggested = 1, preferredCount = 5, useGeneration = false, previous = []) {
  const form = node('form','',panel,'quiz-setup');
  node('h3','Préparer le quiz',form);
  let live;
  if (generation.enabled) {
    const source = node('label','',form,'quiz-source');
    live = node('input','',source);
    live.type = 'checkbox';
    live.checked = useGeneration;
    node('span','Générer des questions avec Gemini',source);
  } else {
    node('p','Banque locale · configure Gemini sur le serveur pour générer de nouvelles questions.',form,'source');
  }
  function field(label, id, onPick) {
    const menu = node('details','',form,'quiz-field');
    menu.id = id;
    const summary = node('summary','',menu);
    node('span',label,summary,'quiz-field-label');
    summary.addEventListener('click',event => {
      if (menu.classList.contains('quiz-field-fixed')) event.preventDefault();
    });
    const selected = node('strong','',summary);
    const choices = node('div','',menu,'quiz-field-options');
    choices.setAttribute('role','group');
    choices.setAttribute('aria-label',label);
    menu.addEventListener('keydown',event => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        summary.focus();
      }
    });
    let value;
    return {
      get value() { return value; },
      setOptions(options, current) {
        value = current;
        selected.textContent = options.find(option => option.value === current).label;
        menu.classList.toggle('quiz-field-fixed',options.length === 1);
        summary.tabIndex = options.length === 1 ? -1 : 0;
        if (options.length === 1) menu.open = false;
        choices.replaceChildren();
        for (const option of options) {
          const choice = button(option.label,choices,() => {
            this.setOptions(options,option.value);
            menu.open = false;
            summary.focus();
            onPick?.();
          });
          choice.setAttribute('aria-pressed',option.value === current);
        }
      },
    };
  }

  const level = field('Difficulté','quiz-difficulty',updateCount);
  const count = field('Nombre de questions','quiz-count');
  const availability = node('p','',form,'source');
  function updateLevels(suggestion) {
    const levels = difficulties.map((name, position) => {
    const value = position + 1;
    const available = quizPool(course,progress,value).length;
      return {value, label:name, available};
    }).filter(option => live?.checked || option.available);
    const first = levels[0];
    if (!first) return;
    const initialLevel = levels.some(option => option.value === suggestion) ? suggestion : first.value;
    level.setOptions(levels,initialLevel);
    updateCount();
  }

  function updateCount() {
    const available = live?.checked ? generation.max : quizPool(course,progress,level.value).length;
    availability.textContent = live?.checked
      ? 'Questions générées à partir des fiches de ce cours. Les réponses peuvent nécessiter une vérification.'
      : available === 1 ? '1 question disponible à ce niveau.' : available + ' questions disponibles à ce niveau.';
    const options = Array.from({length:available},(_,index) => ({value:index + 1,label:String(index + 1)}));
    count.setOptions(options,Math.min(preferredCount,available));
  }
  const coach = node('details','',form,'quiz-coach');
  node('summary','M’aider à choisir une difficulté',coach);
  const goal = node('label','Qu’est-ce que tu veux travailler ?',coach);
  const goalInput = node('input','',goal);
  goalInput.type = 'text';
  goalInput.maxLength = 180;
  const suggestion = node('p','',coach,'source');
  suggestion.setAttribute('role','status');
  button('Suggérer un niveau',coach,() => {
    const predicted = classifyIntent(goalInput.value);
    if (!predicted) {
      suggestion.textContent = 'Précise ton objectif : mémoriser une définition, résoudre un exercice ou justifier un résultat.';
      return;
    }
    const available = live?.checked || quizPool(course,progress,predicted).length;
    if (available) updateLevels(predicted);
    suggestion.textContent = available ? 'Niveau suggéré : ' + difficulties[predicted - 1]
      : 'Niveau suggéré : ' + difficulties[predicted - 1] + '. Aucune question locale à ce niveau.';
  });
  updateLevels(suggested);
  if (live) live.onchange = () => updateLevels(level.value);
  const launch = node('button','Lancer le quiz',form,'primary');
  launch.type = 'submit';
  form.onsubmit = async event => {
    event.preventDefault();
    if (launch.disabled) return;
    const difficulty = level.value;
    const length = count.value;
    const useLive = Boolean(live?.checked);
    let questions;
    if (useLive) {
      launch.disabled = true;
      availability.textContent = 'Gemini prépare les questions de ce cours…';
      try {
        const response = await fetch('/api/quiz',{
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body:JSON.stringify({courseId:course.id,difficulty,count:length,exclude:previous}),
          signal:AbortSignal.timeout(50000),
        });
        const result = await response.json();
        if (!form.isConnected) return;
        if (!response.ok) {
          availability.textContent = result.error ?? 'La génération a échoué.';
          panel.querySelector('.generation-trace')?.remove();
          showTrace(result,panel);
          return;
        }
        questions = result.questions;
        generationReport = result;
      } catch {
        if (form.isConnected) availability.textContent = 'Génération indisponible. Réessaie ou utilise la banque locale.';
        return;
      } finally {
        launch.disabled = false;
      }
    } else {
      questions = quizPool(course,progress,difficulty).slice(0,length);
    }
    quizLevel = difficulty;
    generatedQuiz = useLive;
    start('quiz',questions);
    panel.querySelector('h3')?.focus();
  };
}

function render(focus = false) {
  navigation();
  byId('session-progress').closest('.session-progress').hidden = !queue;
  byId('session-progress').max = queue?.length || 1;
  byId('session-progress').value = index;
  byId('session-label').textContent = 'Objectif de séance · ' + index + ' / ' + (queue?.length ?? 0);
  const panel = byId('study');
  panel.replaceChildren();
  if (!queue) {
    configureQuiz(panel);
    return;
  }
  const card = queue[index];
  if (!card) {
    node('h3','Session terminée',panel);
    node('p',sessionCorrect + ' / ' + queue.length + ' réussites · +' + sessionXp + ' XP',panel);
    if (mode === 'card') {
      button('Nouvelle session',panel,() => start(mode),true).focus();
      return;
    }
    const total = queue.length;
    const score = Math.floor(100 * sessionCorrect / total);
    const previous = queue.map(item => item.id);
    const nextLevel = quizLevel + 1;
    const replay = quizPool(course,progress,quizLevel,previous);
    const unseen = replay.length - total;
    node('p',score + ' % · ' + difficulties[quizLevel - 1],panel);
    if (generatedQuiz) showTrace(generationReport,panel);
    const hasNextLevel = nextLevel <= difficulties.length && (generatedQuiz || quizPool(course,progress,nextLevel).length > 0);
    const qualified = canAdvance(sessionCorrect,total);
    if (hasNextLevel && !qualified) {
      node('p','Pour monter de niveau, réussis un sans-faute ou obtiens au moins 85 % sur 5 questions ou plus.',panel);
    }
    if (sessionCorrect === total && !hasNextLevel) {
      node('p','Sans-faute ! Tu as atteint le niveau le plus élevé disponible dans ce cours.',panel);
    }
    if (!generatedQuiz && unseen < total) {
      node('p',unseen ? unseen + ' nouvelle(s) question(s) disponible(s) dans cette banque.' : 'Toutes les questions de ce niveau ont été vues dans ce quiz.',panel);
    }
    const actions = node('div','',panel,'actions');
    if (qualified && hasNextLevel) {
      button('Passer au niveau supérieur',actions,() => {
        const live = generatedQuiz;
        start('quiz');
        panel.replaceChildren();
        configureQuiz(panel,nextLevel,total,live);
        panel.querySelector('.quiz-field summary')?.focus();
      },true);
    }
    const queueBeforeReplay = queue.map(item => item.question);
    button('Rejouer au même niveau',actions,() => {
      if (generatedQuiz) {
        start('quiz');
        panel.replaceChildren();
        configureQuiz(panel,quizLevel,total,true,queueBeforeReplay);
      } else {
        start('quiz',replay.slice(0,total));
      }
      panel.querySelector('h3')?.focus();
    },!actions.children.length);
    button('Choisir un autre quiz',actions,() => {
      start('quiz');
      panel.querySelector('.quiz-field summary')?.focus();
    });
    actions.querySelector('button').focus();
    return;
  }
  node('p',remediation ? 'CARTE À REVOIR' : (mode === 'quiz' ? difficulties[quizLevel - 1] + ' · ' : '') + (index + 1) + ' / ' + queue.length,panel,'tag');
  if (generatedQuiz) node('p','Question générée · Gemini',panel,'source');
  const prompt = node('h3',card.question,panel);
  prompt.tabIndex = -1;
  if (focus) prompt.focus();
  const next = () => { index++; remediation = false; render(true); };
  const reveal = () => {
    const answer = node('div','',panel,'answer-reveal');
    node('p',card.answer,answer);
    node('p',card.source ?? (course.week ? 'Support du cours · ' + course.source : course.source),answer,'source');
  };
  if (remediation) {
    reveal();
    button('Continuer le quiz',panel,next,true);
    return;
  }
  if (mode === 'card') {
    button('Retourner la carte',panel,event => {
      event.currentTarget.remove();
      reveal();
      const actions = node('div','',panel,'actions');
      button('À revoir',actions,() => { save(card,'card',false); next(); }).focus();
      button('Je savais',actions,() => { save(card,'card',true); next(); },true);
    },true);
    return;
  }
  const options = [...card.options];
  for (let i=options.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [options[i],options[j]] = [options[j],options[i]];
  }
  const choices = node('div','',panel,'choices');
  for (const option of options) {
    button(option,choices,event => {
      for (const item of choices.children) item.disabled = true;
      const correct = option === card.answer;
      choices.querySelectorAll('button').forEach(item => {
        if (item.textContent === card.answer) item.classList.add('correct');
      });
      if (!correct) event.currentTarget.classList.add('incorrect');
      save(card,'quiz',correct);
      if (correct) {
        reveal();
        button('Continuer',panel,next,true).focus();
      } else {
        node('p','Réponse incorrecte. Revois la carte de cette notion.',panel);
        button('Revoir la notion',panel,() => {remediation = true; render(true);},true).focus();
      }
    });
  }
}
byId('cards').onclick = () => start('card');
byId('quiz').onclick = () => start('quiz');
initDiscovery({
  openPractice(practice) {
    course = courses.find(item => item.id === practice);
    start(mode);
    const heading = byId('course-title');
    heading.tabIndex = -1;
    heading.focus();
  },
  openQuiz(practice) {
    freeSession ??= {course, mode};
    course = courses.find(item => item.id === practice);
    byId('targeted-study').append(byId('study-session'));
    start('quiz');
    byId('study').querySelector('.quiz-field summary')?.focus();
  },
  resetQuiz() {
    if (!freeSession) return;
    ({course, mode} = freeSession);
    freeSession = null;
    byId('free-study').append(byId('study-session'));
    start(mode);
  },
});
start(mode);