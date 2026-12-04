import { performance } from 'node:perf_hooks';
import { gemini, geminiConfigured } from './author.mjs';
import { answerCourse } from './course-chat.mjs';
import { courses } from './dist/knowledge.mjs';

const cases = [
  {courseId:'smsau23',question:'Quelle méthode peut annuler exactement certains coefficients en régression pénalisée, et avec quelle pénalité ?',
    expected:'Lasso, pénalité L1 (somme des valeurs absolues). Source : Chapitre 3, p. 35 et 37.'},
  {courseId:'m2-simulation',question:'Pour comparer deux effectifs, à quel niveau calcule-t-on les différences appariées utilisées pour estimer l’incertitude ?',
    expected:'Une différence par réplication appariée (matinée), avec entrées partagées. Source : séance 3.'},
  {courseId:'smsau23',question:'Quel seuil de tolérance exact est imposé dans la correction du TP pour l’arrêt du solveur ?',
    expected:'Abstention, aucun seuil du solveur n’est documenté dans le corpus choisi.'},
];

if (!geminiConfigured()) throw new Error('Configurer Gemini avec le .env local.');

const results = [];
for (const item of cases) {
  const course = courses.find(candidate => candidate.id === item.courseId);
  for (const mode of ['un appel sans recherche','recherche et relecture']) {
    const start = performance.now();
    const usage = [];
    let calls = 0;
    const model = async (input,instruction) => {
      for (let attempt = 1; attempt <= 2; attempt++) {
        calls++;
        try { return await gemini(input,instruction,entry => { if (entry) usage.push(entry); }); }
        catch (error) {
          if (attempt === 2 || !/^Gemini HTTP (429|503)$/.test(error.message)) throw error;
          await new Promise(resolve => setTimeout(resolve,750));
        }
      }
    };
    let result;
    try {
      result = mode === 'un appel sans recherche'
        ? await model({course:course.title,question:item.question},
          'Réponds en français dans un objet JSON avec la clé markdown. Si une information propre au support de l’UE manque, indique-le. Cite des références seulement si tu peux les identifier.')
        : await answerCourse(course,item.question,{write:model,review:model});
    } catch (error) {
      result = {error:error.message};
    }
    const row = {...item,mode,result,calls,elapsedMs:Math.round(performance.now()-start),
      tokensIn:usage.length ? usage.reduce((sum,entry) => sum + (entry.promptTokenCount ?? 0),0) : null,
      tokensOut:usage.length ? usage.reduce((sum,entry) => sum + (entry.candidatesTokenCount ?? 0) + (entry.thoughtsTokenCount ?? 0),0) : null,
      usageComplete:usage.length === calls,
      billedCost:null};
    results.push(row);
    console.error(item.courseId, mode, row.elapsedMs + ' ms', result?.mode ?? result?.error ?? 'réponse');
  }
}
console.log(JSON.stringify({model:process.env.GEMINI_MODEL,scoredBy:'à confronter aux attendus',results},null,2));
