import { courseNotes } from './course-notes.mjs';
import { answerCourse } from './course-chat.mjs';
import { units, orientation } from './dist/master.mjs';
import assert from 'node:assert/strict';
import { courses, tracks } from './dist/knowledge.mjs';
import { canAdvance, quizPool, DAY, initial, nextCards, record, xp, readProgress } from './dist/engine.mjs';
import { author, checkDraft } from './author.mjs';
import { generateQuiz } from './quiz-api.mjs';

const start = performance.now();
const testedCourse = courses.find(course => course.id === 'smsau23');
let generationAttempts = 0;
const generated = await generateQuiz(testedCourse,3,1,[],async input => {
  const anchor = input.sources[0];
  if (++generationAttempts === 1) return {questions:[{anchorId:'autre-ue'}]};
  return {questions:[{anchorId:anchor.id,question:'Quel principe justifie l’approche du diagnostic sur cet exemple ?',options:anchor.options}]};
});
assert.equal(generationAttempts,2);
assert.ok(testedCourse.cards.some(card => card.id === generated.questions[0].id && card.answer === generated.questions[0].answer));
assert.equal(generated.trace.length,2);
assert.equal(new Set(courses.map(course => course.id)).size,courses.length);
assert.ok(tracks.every(track => courses.some(course => course.track === track.id)));
assert.equal(new Set(units.map(unit => unit.code)).size,units.length);
assert.ok([1,2,3,4].every(semester => units.some(unit => unit.semester === semester)));
assert.ok(units.every(unit => !unit.practice || courses.some(course => course.id === unit.practice)));
assert.equal(orientation.length,4);
assert.equal(units.find(unit => unit.code === 'SMSCU66-PYTHON').parent,'SMSCU66');
assert.equal(units.find(unit => unit.code === 'SMSCU68-JC').parent,'SMSCU68');
assert.equal(units.find(unit => unit.code === 'SMSC65A').practice,'m2-cs-intro');
for (const unit of units.filter(unit => unit.support)) {
  const pack = courses.find(course => course.id === unit.practice);
  assert.ok(pack?.cards.length && pack.cards.every(card => card.source));
  assert.equal(new Set(pack.cards.map(card => card.id)).size,pack.cards.length);
  const minimum = unit.semester <= 2 || pack.id === 'm2-svm' ? 5 : 1;
  for (const level of [1,2,3]) assert.ok(quizPool(pack,initial(),level).length >= minimum,unit.code);
  assert.ok(courseNotes[unit.practice]?.length);
  assert.ok(courseNotes[unit.practice].every(note => !pack.cards.some(card => card.id === note.id)));
}
const sqlCourse = courses.find(course => course.id === 'smsau26');
const ridgeCourse = courses.find(course => course.id === 'smsau23');
const ridge = await answerCourse(ridgeCourse,"qu'est ce que la régression ridge?");
assert.equal(ridge.mode,'fiche');
assert.deepEqual(ridge.sources.map(source => source.id),['ridge-definition']);
assert.match(ridge.markdown,/carrés des coefficients/);
const lasso = await answerCourse(ridgeCourse,"qu'est-ce que la régularisation lasso?");
assert.deepEqual(lasso.sources.map(source => source.id),['lasso-definition']);
assert.match(lasso.markdown,/valeurs absolues/);
const unknownPenalty = await answerCourse(ridgeCourse,"qu'est-ce que la régularisation elastic net?");
assert.equal(unknownPenalty.mode,'abstention');
assert.deepEqual(unknownPenalty.sources,[]);
for (const id of ['smsbu27','m2-svm']) {
  const kkt = await answerCourse(courses.find(course => course.id === id),"qu'est-ce que KKT?");
  assert.deepEqual(kkt.sources.map(source => source.id),['kkt-course']);
  assert.match(kkt.markdown,/Complémentarité/);
}
const misplacedKkt = await answerCourse(sqlCourse,"qu'est-ce que KKT?");
assert.equal(misplacedKkt.mode,'abstention');
assert.match(misplacedKkt.markdown,/SMSBU27/);
assert.deepEqual(misplacedKkt.sources,[]);
const stationary = await answerCourse(courses.find(course => course.id === 'smsbu28'),"qu'est-ce qu'une chaine stationnaire?");
assert.deepEqual(stationary.sources.map(source => source.id),['markov-stationarity']);
assert.ok(stationary.markdown.includes('\\pi P = \\pi'));
const question = 'Comment fonctionne une projection des attributs en algèbre relationnelle ?';
const excerpts = await answerCourse(sqlCourse,question);
assert.equal(excerpts.mode,'fiche');
assert.deepEqual(excerpts.sources.map(source => source.id),['projection-cm']);
assert.match(excerpts.markdown,/relation Localisation/);
assert.equal((await answerCourse(sqlCourse,'astrophysique volcan marées')).mode,'abstention');
let writes = 0;
const grounded = await answerCourse(sqlCourse,question,{
  write:async ({passages,feedback}) => {
    assert.ok(passages.every(item => courseNotes.smsau26.some(note => note.id === item.id)));
    return {
    markdown:'### Projection\nElle conserve les attributs demandés.',
    citations:[++writes === 1 ? 'project' : (assert.ok(feedback), passages[0].id)],
    };
  },
  review:async () => ({status:'accept',feedback:''}),
});
assert.equal(grounded.mode,'gemini');
assert.equal(writes,2);
assert.ok(grounded.trace.some(step => step.action === 'contrôle des citations'));
for (const difficulty of [1,2,3]) {
  const pool = quizPool(sqlCourse,initial(),difficulty);
  assert.equal(pool.length,7);
  const previous = pool.slice(0,5).map(card => card.id);
  const replay = quizPool(sqlCourse,initial(),difficulty,previous);
  assert.ok(replay.slice(0,2).every(card => !previous.includes(card.id)));
  assert.equal(new Set(replay.map(card => card.id)).size,7);
}
assert.equal(canAdvance(0,0),false);
assert.equal(canAdvance(1,1),true);
assert.equal(canAdvance(4,4),true);
assert.equal(canAdvance(3,4),false);
assert.equal(canAdvance(4,5),false);
assert.equal(canAdvance(5,5),true);
assert.equal(canAdvance(17,20),true);
assert.equal(canAdvance(16,19),false);
let scenarios = 0;
let baseline = 0;
let adaptive = 0;
for (const course of courses) {
  for (const card of course.cards) assert.equal(checkDraft({question:card.question,options:card.options},card),null);
  for (const target of course.cards) {
    scenarios++;
    const missed = record(initial(),course.id,target.id,'quiz',false,0).state;
    baseline += Number(course.cards[0].id === target.id);
    adaptive += Number(nextCards(course,missed,0)[0].id === target.id);
    const first = record(missed,course.id,target.id,'quiz',true,1);
    assert.equal(first.gained,20);
    assert.equal(first.state.cards[course.id + '/' + target.id].due,DAY + 1);
    assert.equal(record(first.state,course.id,target.id,'quiz',true,2).gained,0);
    assert.equal(xp(first.state,course.id),20);
    assert.equal(xp(first.state,courses.find(item => item.id !== course.id).id),0);
    assert.deepEqual(readProgress({getItem:() => JSON.stringify(first.state)}),first.state);
  }
}
const course = courses[0];
const card = course.cards[0];
const simulated = ({feedback}) => ({question:card.question, options:feedback ? card.options : [card.answer,card.answer,'Autre']});
assert.equal((await author(course,card,simulated,1)).status,'blocked');
const revised = await author(course,card,simulated);
assert.equal(revised.status,'review');
assert.equal(revised.trace.length,2);
assert.equal(revised.trace[0].feedback,'Options dupliquées.');
assert.equal(revised.trace[1].feedback,null);
console.log(JSON.stringify({scenarios, staticOrder:baseline, adaptiveOrder:adaptive,
  authorOneAttempt:'blocked', authorTwoAttempts:'review', elapsedMs:performance.now()-start, apiCalls:0},null,2));