import { initDiscovery } from './discover.mjs';
import { courses, tracks } from './knowledge.mjs';
import { nextCards, readProgress, record, xp } from './engine.mjs';

const byId = id => document.getElementById(id);
let progress = readProgress(localStorage);
let course = courses[0];
let mode = 'card';
let queue;
let index;
let remediation;
let sessionCorrect;
let sessionXp;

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

function start(activity) {
  mode = activity;
  queue = nextCards(course, progress);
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
  byId('total-xp').textContent = total + ' XP';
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
  byId('status').textContent = status;
  navigation();
}

function render(focus = false) {
  navigation();
  byId('session-progress').max = queue.length || 1;
  byId('session-progress').value = index;
  byId('session-label').textContent = 'Objectif de séance · ' + index + ' / ' + queue.length;
  const panel = byId('study');
  panel.replaceChildren();
  const card = queue[index];
  if (!card) {
    node('h3','Session terminée',panel);
    node('p',sessionCorrect + ' / ' + queue.length + ' réussites · +' + sessionXp + ' XP',panel);
    button('Nouvelle session',panel,() => start(mode),true).focus();
    return;
  }
  node('p',remediation ? 'CARTE À REVOIR' : (index + 1) + ' / ' + queue.length,panel,'tag');
  const prompt = node('h3',card.question,panel);
  prompt.tabIndex = -1;
  if (focus) prompt.focus();
  const next = () => { index++; remediation = false; render(true); };
  const reveal = () => {
    node('p',card.answer,panel);
    node('p',card.source ?? (course.week ? 'Support du cours · ' + course.source : course.source),panel,'source');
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
initDiscovery(practice => { course = courses.find(item => item.id === practice); start(mode); byId('course-title').tabIndex = -1; byId('course-title').focus(); });
start(mode);