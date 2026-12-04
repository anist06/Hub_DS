const tokenize = text => text.toLowerCase().normalize('NFD')
  .replace(/\p{M}/gu,'').match(/[\p{L}\p{N}]+/gu) ?? [];

export const examples = [
  [1,'donne la définition et rappelle le vocabulaire'],
  [1,'mémoriser les termes et réciter les formules'],
  [1,'identifier les concepts de base et reconnaître une propriété'],
  [1,'rappelle la notion et explique le sens des termes'],
  [2,'calculer la valeur sur un exemple numérique'],
  [2,'appliquer la formule pour résoudre cet exercice'],
  [2,'utiliser la méthode sur un cas concret et calculer un résultat'],
  [2,'résoudre un exercice court par le calcul'],
  [3,'interpréter un résultat et justifier la démarche'],
  [3,'diagnostiquer un biais et critiquer la conclusion'],
  [3,'comparer deux choix et identifier une hypothèse violée'],
  [3,'argumenter et expliquer pourquoi le résultat est trompeur'],
];

const terms = text => tokenize(text).filter(token => token.length > 3);
export function trainIntent(rows) {
  const vocabulary = new Set(rows.flatMap(([,text]) => terms(text)));
  const classes = new Map();
  for (const [label,text] of rows) {
    if (!classes.has(label)) classes.set(label,{docs:0,total:0,counts:new Map()});
    const group = classes.get(label);
    group.docs++;
    for (const token of terms(text)) {
      group.total++;
      group.counts.set(token,(group.counts.get(token) ?? 0) + 1);
    }
  }
  return text => {
    const known = terms(text).filter(token => vocabulary.has(token));
    if (!known.length) return null;
    const ranked = [...classes].map(([label,group]) => ({
      label,
      score:known.reduce((sum,token) => sum + Math.log(((group.counts.get(token) ?? 0) + 1) /
        (group.total + vocabulary.size)), Math.log(group.docs / rows.length)),
    })).sort((a,b) => b.score - a.score);
    return ranked[0].score - ranked[1].score >= 0.4 ? ranked[0].label : null;
  };
}

export const classifyIntent = trainIntent(examples);

export function keywordBaseline(text) {
  const tokens = terms(text);
  if (tokens.some(token => ['definition','rappel','bases'].includes(token))) return 1;
  if (tokens.some(token => ['exercice','calcul','appliquer'].includes(token))) return 2;
  if (tokens.some(token => ['justifier','interpreter','comparer'].includes(token))) return 3;
  return null;
}
