import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { retrieveContext } from './retrieval.mjs';
import { courses } from './dist/knowledge.mjs';

export function checkDraft(draft, card) {
  if (typeof draft?.question !== 'string' || draft.question.trim().length < 10) return 'Question trop courte.';
  if (!Array.isArray(draft.options) || draft.options.length !== 3 ||
      draft.options.some(value => typeof value !== 'string' || !value.trim() || value.length > 300)) return 'Trois options textuelles requises.';
  if (new Set(draft.options.map(value => value.trim().toLowerCase())).size !== 3) return 'Options dupliquées.';
  if (draft.options.filter(value => value === card.answer).length !== 1) return 'La bonne réponse doit correspondre exactement à la fiche.';
  return null;
}

export async function author(course, card, propose, budget = 2) {
  const skill = await readFile(new URL('./skills/revision-coach.md',import.meta.url),'utf8');
  const context = await retrieveContext(course,card);
  const trace = [];
  let feedback = null;
  for (let attempt=1; attempt<=budget; attempt++) {
    const draft = await propose({skill, course:course.title, source:course.source, card, context, feedback});
    feedback = checkDraft(draft,card);
    trace.push({attempt, feedback});
    if (!feedback) return {status:'review', draft, source:course.source, trace};
  }
  return {status:'blocked',trace};
}

export function geminiConfigured() {
  return Boolean(process.env.GEMINI_API_KEY && /^[a-z0-9.-]+$/.test(process.env.GEMINI_MODEL ?? ''));
}

export async function gemini(input, instruction = 'Crée un brouillon de quiz à partir de la fiche. Retourne un objet JSON avec question et options (trois chaînes) et conserve exactement la bonne réponse. Corrige le défaut indiqué dans feedback.', onUsage = () => {}) {
  const model = process.env.GEMINI_MODEL;
  const key = process.env.GEMINI_API_KEY;
  if (!key || !model || !/^[a-z0-9.-]+$/.test(model)) throw new Error('Configurer GEMINI_API_KEY et GEMINI_MODEL.');
  const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent',{
    method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},
    signal:AbortSignal.timeout(10000),
    body:JSON.stringify({
      systemInstruction:{parts:[{text:instruction}]},
      contents:[{parts:[{text:JSON.stringify(input)}]}],
      generationConfig:{responseMimeType:'application/json',temperature:0},
    }),
  });
  if (!response.ok) throw new Error('Gemini HTTP ' + response.status);
  const body = await response.json();
  onUsage(body.usageMetadata);
  const content = body.candidates?.[0]?.content?.parts?.find(part => !part.thought)?.text;
  try { return JSON.parse(content); }
  catch { return null; }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const course = courses.find(item => item.id === process.argv[2]);
    const card = course?.cards.find(item => item.id === process.argv[3]);
    if (!card) throw new Error('Usage : node author.mjs <cours> <carte>, par exemple rag bm25.');
    console.log(JSON.stringify(await author(course,card,gemini),null,2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}