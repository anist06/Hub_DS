import { gemini, geminiConfigured } from './author.mjs';
import assert from 'node:assert/strict';
import { classifyIntent, keywordBaseline } from './dist/intent.mjs';
import { rankPassages } from './retrieval.mjs';
import { generateQuiz } from './quiz-api.mjs';
import { courses } from './dist/knowledge.mjs';

const heldOut = [
  [1,'je veux la définition des termes'],
  [1,'aide-moi à mémoriser le vocabulaire'],
  [1,'rappelle moi les concepts'],
  [2,'un exercice avec un exemple numérique'],
  [2,'je veux calculer la valeur'],
  [2,'donne un cas concret à résoudre'],
  [3,'je souhaite justifier cette conclusion'],
  [3,'diagnostiquer une hypothèse violée'],
  [3,'interpréter une décision trompeuse'],
  [null,'bonjour météo'],
];

function measure(classifier) {
  const predictions = heldOut.map(([label,text]) => ({label,predicted:classifier(text)}));
  const scores = [1,2,3].map(label => {
    const tp = predictions.filter(row => row.label === label && row.predicted === label).length;
    const fp = predictions.filter(row => row.label !== label && row.predicted === label).length;
    const fn = predictions.filter(row => row.label === label && row.predicted !== label).length;
    const precision = tp / (tp + fp || 1);
    const recall = tp / (tp + fn || 1);
    return {label,precision,recall,f1:2 * precision * recall / (precision + recall || 1)};
  });
  return {correct:predictions.filter(row => row.label === row.predicted).length,total:predictions.length,
    macroF1:scores.reduce((sum,row) => sum + row.f1,0) / scores.length, scores};
}

const passages = [
  {id:'diagnostics',text:'Les résidus servent aux diagnostics. Le graphique des résidus aide à analyser un mauvais ajustement.'},
  {id:'variance',text:'Une variance résiduelle qui croît avec x correspond à une hétéroscédasticité.'},
  {id:'selection',text:'Les résidus interviennent dans certaines formulations des critères AIC et BIC.'},
];
const query = 'résidus hétéroscédasticité';
assert.equal(rankPassages(passages,query,'overlap')[0].id,'diagnostics');
assert.equal(rankPassages(passages,query)[0].id,'variance');

const course = courses.find(item => item.id === 'smsau23');
const writer = async ({sources,feedback}) => ({
  questions:[{anchorId:sources[0].id,options:sources[0].options,
    question:feedback ? 'Quel principe explique le phénomène dans cet exercice de régression ?' : 'Quel principe du modèle est évoqué ici ?'}],
});
for (const budget of [1,2]) {
  const start = performance.now();
  let calls = 0;
  let reviews = 0;
  const result = await generateQuiz(course,3,1,[],async input => {
    calls++;
    return writer(input);
  },async () => {
    calls++;
    reviews++;
    return reviews === 1 ? {status:'revise',feedback:'Précise le contexte de régression.'} : {status:'accept',feedback:''};
  },budget);
  assert.equal(result.questions.length,budget === 1 ? 0 : 1);
  console.log(JSON.stringify({scenario:'écrivain et relecteur simulés',budget,calls,stop:result.stop,elapsedMs:performance.now()-start,trace:result.trace.map(({attempt,review})=>({attempt,review}))}));
}
console.log(JSON.stringify({scenario:'triage de difficulté sur exemples synthétiques distincts',
  keyword:measure(keywordBaseline),naiveBayes:measure(classifyIntent),retrieval:'cas construit : recouvrement → diagnostics, BM25 → variance'},null,2));

if (process.argv.includes('--gemini')) {
  if (!geminiConfigured()) throw new Error('Configurer GEMINI_API_KEY et GEMINI_MODEL avant cette évaluation.');
  for (const budget of [1,2]) {
    const result = await generateQuiz(course,3,3,[],gemini,gemini,budget);
    console.log(JSON.stringify({scenario:'quiz réel à relire',budget,...result},null,2));
  }
}
