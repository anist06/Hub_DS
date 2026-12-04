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
  byId('status').textContent = '';
  render();
}

function navigation() {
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
  let status = result.gained ? '+' + result.gained + ' XP' : correct ? 'Révision enregistrée' : 'Notion à retravailler';
  try { localStorage.setItem('hub-revision-v1',JSON.stringify(progress)); }
  catch { status += ' · progression disponible pour cette session'; }
  byId('status').textContent = status;
  navigation();
}

function render(focus = false) {
  navigation();
  const panel = byId('study');
  panel.replaceChildren();
  const card = queue[index];
  if (!card) {
    node('h3','Session terminée',panel);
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
    node('p',course.week ? 'Support du cours · ' + course.source : course.source,panel,'source');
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
    button(option,choices,() => {
      for (const item of choices.children) item.disabled = true;
      const correct = option === card.answer;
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