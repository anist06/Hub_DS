import { mountNotebook } from './notebook.mjs';
import { orientation, programme, units } from './master.mjs';

export function initDiscovery({openPractice, openQuiz, resetQuiz}) {
  const id = name => document.getElementById(name);
  const select = id('unit-select');
  const details = id('unit-details');
  const panel = id('targeted');
  const free = id('free');
  const catalogTab = id('targeted-tab');
  const freeTab = id('free-tab');

  function add(tag, text, into) {
    const element = document.createElement(tag);
    element.textContent = text;
    into.append(element);
    return element;
  }

  function link(label, url, into) {
    add('a',label,into).href = url;
  }

  function view(targeted) {
    if (!targeted) resetQuiz();
    panel.hidden = !targeted;
    free.hidden = targeted;
    catalogTab.setAttribute('aria-pressed',targeted);
    freeTab.setAttribute('aria-pressed',!targeted);
  }

  for (const semester of [1,2,3,4]) {
    const group = add('optgroup','',select);
    group.label = (semester <= 2 ? 'M1' : 'M2') + ' · semestre ' + semester;
    for (const unit of units.filter(item => item.semester === semester)) {
      add('option',unit.title + ' · ' + unit.code,group).value = unit.code;
    }
  }

  select.addEventListener('change',() => {
    resetQuiz();
    details.replaceChildren();
    const unit = units.find(item => item.code === select.value);
    if (!unit) return;
    add('h3',unit.title,details);
    add('p',[unit.code,'S' + unit.semester,unit.ects && unit.ects + ' ECTS',unit.optional && 'Option'].filter(Boolean).join(' · '),details);
    link('Consulter la maquette AMU',programme.source,details);
    if (unit.practice) {
      add('p',unit.support ? 'Support partiel · ' + unit.support : 'Des cartes de démonstration sont disponibles sur une notion liée.',details);
      const actions = add('div','',details);
      actions.className = 'actions unit-actions';
      if (unit.support) {
        const quiz = add('button','Lancer le quiz de cette UE',actions);
        quiz.type = 'button';
        quiz.className = 'primary';
        quiz.onclick = () => openQuiz(unit.practice);
        const ask = add('button','Poser une question sur cette UE',actions);
        ask.type = 'button';
        let input;
        ask.onclick = () => {
          resetQuiz();
          input ??= mountNotebook(unit,details);
          input.focus();
        };
      } else {
        add('p','Quiz de cette UE en attente du support de cours.',details);
      }
      const action = add('button','Ouvrir les cartes associées',actions);
      action.type = 'button';
      action.onclick = () => { view(false); openPractice(unit.practice); };
    } else {
      add('p','Support de cours à intégrer pour proposer les cartes et le quiz de cette UE.',details);
    }
  });

  freeTab.onclick = () => view(false);
  catalogTab.onclick = () => { view(true); select.focus(); };
  id('programme-summary').textContent = programme.title + ' · ' + programme.year
    + ' · ' + programme.campus + ' · ' + programme.ects + ' ECTS. ' + programme.layout;
  link('Offre de formation AMU',programme.source,id('programme-source'));
  for (const item of orientation) {
    const card = add('article','',id('orientation-cards'));
    add('h3',item.title,card);
    add('p',item.text,card);
    link('Source officielle',item.source,card);
  }
  view(false);
}
