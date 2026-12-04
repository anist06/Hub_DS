import { courses } from './knowledge.mjs';
import { mountNotebook } from './notebook.mjs';
import { orientation, programme, units } from './master.mjs';

export function initDiscovery({openPractice, openQuiz, resetQuiz}) {
  const id = name => document.getElementById(name);
  const select = id('unit-select');
  const details = id('unit-details');
  function add(tag, text, into) {
    const element = document.createElement(tag);
    element.textContent = text;
    into.append(element);
    return element;
  }

  function link(label, url, into) {
    add('a',label,into).href = url;
  }

  function addNotebookButton(unit, parent) {
    const ask = add('button',unit.readings ? 'Poser une question sur un article' : 'Poser une question sur cette UE',parent);
    ask.type = 'button';
    let input;
    ask.onclick = () => {
      resetQuiz();
      input ??= mountNotebook(unit,details);
      input.focus();
    };
  }

  for (const semester of [1,2,3,4]) {
    const group = add('optgroup','',select);
    group.label = (semester <= 2 ? 'M1' : 'M2') + ' · semestre ' + semester;
    for (const unit of units.filter(item => item.semester === semester)) {
      const suffix = unit.chooseModule ? ' · choisir un module ci-dessous' : unit.support ? '' : ' · support manquant';
      const label = (unit.parent ? '↳ ' : '') + unit.title + ' · ' + (unit.local ? unit.parent : unit.code) + suffix;
      const option = add('option',label,group);
      option.value = unit.code;
      option.disabled = Boolean(unit.chooseModule || !unit.support);
    }
  }

  select.addEventListener('change',() => {
    resetQuiz();
    details.replaceChildren();
    const unit = units.find(item => item.code === select.value);
    if (!unit) return;
    add('h3',unit.title,details);
    add('p',[unit.local ? 'Composante de ' + unit.parent : unit.code,'S' + unit.semester,unit.ects && unit.ects + ' ECTS',unit.optional && 'Option'].filter(Boolean).join(' · '),details);
    link('Consulter la maquette AMU',programme.source,details);
    if (unit.readings) {
      add('p','Lis les articles proposés, puis échange sur leurs résultats, leurs méthodes et leurs limites.',details);
      add('h4','Articles à lire et pistes de discussion',details);
      const readings = add('ul','',details);
      for (const reading of unit.readings) {
        const item = add('li','',readings);
        add('cite',reading.title,item);
        add('p',reading.prompt,item);
      }
      addNotebookButton(unit,details);
      return;
    }
    if (unit.practice) {
      add('p',unit.support ? 'Support partiel · ' + unit.support : 'Des cartes de démonstration sont disponibles sur une notion liée.',details);
      const actions = add('div','',details);
      actions.className = 'actions unit-actions';
      if (unit.support) {
        const course = courses.find(item => item.id === unit.practice);
        if (course) add('p',course.cards.length + ' cartes et questions de révision',details);
        const quiz = add('button','Lancer le quiz de cette UE',actions);
        quiz.type = 'button';
        quiz.className = 'primary';
        quiz.onclick = () => openQuiz(unit.practice);
        addNotebookButton(unit,actions);
      } else {
        add('p','Quiz de cette UE en attente du support de cours.',details);
      }
      const action = add('button','Ouvrir les cartes associées',actions);
      action.type = 'button';
      action.onclick = () => openPractice(unit.practice);
    } else {
      add('p','Support de cours à intégrer pour proposer les cartes et le quiz de cette UE.',details);
    }
  });

  id('programme-summary').textContent = programme.title + ' · ' + programme.year
    + ' · ' + programme.campus + ' · ' + programme.ects + ' ECTS. ' + programme.layout;
  link('Offre de formation AMU',programme.source,id('programme-source'));
  for (const item of orientation) {
    const card = add('article','',id('orientation-cards'));
    add('h3',item.title,card);
    add('p',item.text,card);
    link('Source officielle',item.source,card);
  }
}
