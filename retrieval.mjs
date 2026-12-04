import { readFile } from 'node:fs/promises';

const words = text => text.toLowerCase().normalize('NFD')
  .replace(/\p{M}/gu,'').match(/[\p{L}\p{N}]+/gu) ?? [];

export async function retrieveContext(course, card) {
  const notes = await readFile(new URL('./docs/notes-llm.md',import.meta.url),'utf8');
  const passages = course.cards.filter(item => item.id !== card.id).map(item => ({
    source: item.source ?? course.source,
    text: item.question + ' ' + item.answer,
  }));
  const section = notes.split(/^## /m).find(text => text.includes('<!-- module: ' + course.id + ' -->'));
  if (section) passages.push({source:'docs/notes-llm.md',text:section.split('\n').slice(2).join('\n').trim()});
  const terms = new Set(words(card.question + ' ' + card.answer).filter(word => word.length > 3));
  return passages.map(passage => ({
    ...passage,
    score: [...new Set(words(passage.text))].filter(word => terms.has(word)).length,
  })).filter(passage => passage.score > 0).sort((a,b) => b.score - a.score)
    .slice(0,3).map(({source,text}) => ({source,text}));
}
