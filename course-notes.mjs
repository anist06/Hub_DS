export const courseNotes = {
  smsau23: [{
    id:'ridge-definition',
    aliases:['ridge','régression ridge','régularisation ridge'],
    source:'Supports M1 · Modèle linéaire · Chapitre 3, p. 28–30 du PDF',
    text:'La régression ridge ajoute aux moindres carrés une pénalité proportionnelle à la somme des carrés des coefficients de pente. Plus lambda est grand, plus les coefficients sont ramenés vers zéro. La pénalité peut stabiliser l’estimation lorsque les variables explicatives sont fortement corrélées.',
    markdown:[
      '### Qu’est-ce que la régression ridge ?',
      'La **régression ridge** ajuste un modèle linéaire en ajoutant une pénalité aux moindres carrés. Elle minimise la **somme des carrés des résidus** plus **λ fois la somme des carrés des coefficients de pente**. Dans le critère du cours, la constante n’est pas pénalisée.',
      '- **λ = 0** : on retrouve les moindres carrés ordinaires.',
      '- **λ augmente** : les coefficients de pente sont davantage ramenés vers zéro.',
      'Cette pénalité peut rendre les estimations plus stables quand les variables explicatives sont fortement corrélées.',
    ].join('\n\n'),
  },{
    id:'lasso-definition',
    aliases:['lasso','regression lasso','regularisation lasso'],
    source:'Supports M1 · Modèle linéaire · Chapitre 3, p. 35, 37 et 41 du PDF',
    text:'Le lasso ajoute aux moindres carrés une pénalité L1 proportionnelle à la somme des valeurs absolues des coefficients de pente. Une pénalité suffisante peut rendre certains coefficients exactement nuls, ce qui sélectionne les variables. Ridge utilise une pénalité quadratique L2.',
    markdown:[
      '### Qu’est-ce que la régularisation lasso ?',
      'Le **lasso** ajuste un modèle linéaire en minimisant la **somme des carrés des résidus** plus **λ fois la somme des valeurs absolues des coefficients de pente**. Cette pénalité est appelée **L1**.',
      '- **λ = 0** : on retrouve les moindres carrés ordinaires.',
      '- **λ augmente** : certains coefficients peuvent devenir exactement nuls. Le lasso peut donc sélectionner les variables.',
      'Dans le cours, **ridge** utilise la somme des carrés des coefficients (**L2**), tandis que le **lasso** utilise la somme de leurs valeurs absolues (**L1**).',
    ].join('\n\n'),
  }],
};
