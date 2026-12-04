import { courses } from './knowledge.mjs';
export const DAY = 86400000;
export const initial = () => ({version:1, cards:{}, earned:{}});
const key = (course, card) => course + '/' + card;

export function nextCards(course, state, now = Date.now()) {
  return [...course.cards].sort((a,b) => rank(a) - rank(b));
  function rank(card) {
    const saved = state.cards[key(course.id, card.id)];
    if (!saved) return 1;
    if (saved.due <= now) return saved.correct ? 2 : 0;
    return saved.correct ? 4 : 3;
  }
}

export function record(state, course, card, activity, correct, now = Date.now()) {
  if (!['card','quiz'].includes(activity)) throw new Error('Activité inconnue');
  if (!courses.some(item => item.id === course && item.cards.some(entry => entry.id === card))) throw new Error('Carte inconnue');
  const id = key(course, card);
  const old = state.cards[id];
  const streak = correct ? (old?.streak ?? 0) + 1 : 0;
  const interval = correct ? Math.min(7, 2 ** (streak - 1)) * DAY : 0;
  const reward = id + '/' + activity;
  const gained = correct && !state.earned[reward] ? (activity === 'quiz' ? 20 : 10) : 0;
  return {gained, state: {version:1, cards:{...state.cards,[id]:{streak,due:now + interval,correct}},
    earned:gained ? {...state.earned,[reward]:gained} : state.earned}};
}

export function xp(state, course) {
  return Object.entries(state.earned).reduce((sum,[id, value]) => sum + (id.startsWith(course + '/') ? value : 0), 0);
}

export function readProgress(storage) {
  try {
    const state = JSON.parse(storage.getItem('hub-revision-v1'));
    if (state?.version === 1 && state.cards && state.earned
      && Object.values(state.earned).every(value => value === 10 || value === 20)) return state;
  } catch {}
  return initial();
}
export const difficulties = ['Fondamentaux','Application','Approfondissement'];

export function quizPool(course, state, difficulty, previous = []) {
  const prior = new Set(previous);
  const eligible = nextCards(course,state).filter(card => (card.difficulty ?? 1) === difficulty);
  return [...eligible.filter(card => !prior.has(card.id)), ...eligible.filter(card => prior.has(card.id))];
}

export function canAdvance(correct, total) {
  return total > 0 && (correct === total || (total >= 5 && correct * 100 >= 85 * total));
}
