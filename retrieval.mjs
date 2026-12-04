import { readFile } from 'node:fs/promises';

export const tokenize = text => text.toLowerCase().normalize('NFD')
  .replace(/\p{M}/gu,'').match(/[\p{L}\p{N}]+/gu) ?? [];

const notesFile = readFile(new URL('./docs/notes-llm.md',import.meta.url),'utf8');

export function rankPassages(passages, query, method = 'bm25') {
  if (!passages.length) return [];
  const tokens = passages.map(passage => tokenize(passage.text));
  const terms = [...new Set(tokenize(query).filter(word => word.length > 3))];
  const average = tokens.reduce((sum, row) => sum + row.length,0) / tokens.length || 1;
  const frequencies = terms.map(term => tokens.filter(row => row.includes(term)).length);
  return passages.map((passage,index) => {
    const row = tokens[index];
    const score = terms.reduce((sum,term,position) => {
      const tf = row.filter(word => word === term).length;
      if (!tf) return sum;
      if (method === 'overlap') return sum + 1;
      const df = frequencies[position];
      const idf = Math.log1p((tokens.length - df + 0.5) / (df + 0.5));
      return sum + idf * tf * 2.5 / (tf + 1.5 * (0.25 + 0.75 * row.length / average));
    },0);
    return {...passage, score};
  }).filter(passage => passage.score > 0).sort((a,b) => b.score - a.score);
}

export async function retrieveContext(course, card, extraQuery = '', method = 'bm25') {
  const notes = await notesFile;
  const passages = course.cards.filter(item => item.id !== card.id).map(item => ({
    id: item.id, source: item.source ?? course.source,
    text: item.question + ' ' + item.answer,
  }));
  const section = notes.split(/^## /m).find(text => text.includes('<!-- module: ' + course.id + ' -->'));
  if (section) passages.push({
    id: 'notes-' + course.id,
    source:'docs/notes-llm.md',
    text:section.split('\n').slice(2).join('\n').trim(),
  });
  return rankPassages(passages,[card.question,card.answer,extraQuery].join(' '),method).slice(0,3);
}
