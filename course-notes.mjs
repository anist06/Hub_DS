const regularization = {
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

const passages = {
  "smsau20": [
    {
      "id": "rank-nullity",
      "aliases": [
        "théorème du rang",
        "rang et noyau",
        "dimension du noyau"
      ],
      "source": "Applied mathematics · Lecture_1.pdf, p. 14",
      "text": "Pour une application linéaire de domaine de dimension finie, la dimension du domaine est la somme du rang et de la dimension du noyau. Le rang est la dimension de l’image. Pour une matrice à n colonnes, la dimension du noyau vaut donc n moins le rang.",
      "markdown": "### Théorème du rang\n\nPour une application linéaire de domaine de dimension finie, la dimension du domaine est la somme du rang et de la dimension du noyau. Le rang est la dimension de l’image. Pour une matrice à n colonnes, la dimension du noyau vaut donc n moins le rang."
    }
  ],
  "smsau21": [
    {
      "id": "regression-variables",
      "aliases": [
        "variable explicative",
        "variable réponse",
        "modèle statistique"
      ],
      "source": "Statistics · regression.pdf, p. 3 et 5",
      "text": "Un modèle statistique représente une relation entre une variable réponse et une ou plusieurs variables explicatives. Dans l’exemple du support, la réponse est le taux de croissance bactérienne. La variable explicative sert à modéliser ou prédire cette réponse.",
      "markdown": "### Variables dans un modèle statistique\n\nUn modèle statistique représente une relation entre une variable réponse et une ou plusieurs variables explicatives. Dans l’exemple du support, la réponse est le taux de croissance bactérienne. La variable explicative sert à modéliser ou prédire cette réponse."
    },
    {
      "id": "slope-ci",
      "aliases": [
        "intervalle de confiance pour la pente",
        "incertitude de la pente"
      ],
      "source": "Statistics · 00_problems.pdf, p. 1",
      "text": "Dans l’exercice de régression, construire un intervalle de confiance pour la pente sert à exprimer l’incertitude autour de l’estimation de ce coefficient. L’intervalle concerne la pente, tandis qu’un intervalle de prédiction concerne la valeur d’une observation future.",
      "markdown": "### Intervalle de confiance pour la pente\n\nDans l’exercice de régression, construire un intervalle de confiance pour la pente sert à exprimer l’incertitude autour de l’estimation de ce coefficient. L’intervalle concerne la pente, tandis qu’un intervalle de prédiction concerne la valeur d’une observation future."
    }
  ],
  "smsau23": [
    {
      "id": "ols-course",
      "aliases": [
        "moindres carrés",
        "résidu",
        "résidus"
      ],
      "source": "Modèle linéaire · Chapitre 1, p. 23–26 du PDF",
      "text": "Le résidu est la valeur observée moins la valeur ajustée. L’estimateur des moindres carrés choisit les coefficients qui minimisent la somme des résidus au carré.",
      "markdown": "### Moindres carrés et résidus\n\nLe résidu est la valeur observée moins la valeur ajustée. L’estimateur des moindres carrés choisit les coefficients qui minimisent la somme des résidus au carré."
    },
    {
      "id": "prediction-course",
      "aliases": [
        "intervalle de prédiction",
        "intervalle de confiance"
      ],
      "source": "Modèle linéaire · Chapitre 2, p. 35 et 41–42 du PDF",
      "text": "À covariables fixées, l’intervalle de confiance de la réponse moyenne traduit l’incertitude sur sa moyenne estimée. L’intervalle de prédiction d’une nouvelle observation inclut aussi sa variabilité propre.",
      "markdown": "### Prédiction et réponse moyenne\n\nÀ covariables fixées, l’intervalle de confiance de la réponse moyenne traduit l’incertitude sur sa moyenne estimée. L’intervalle de prédiction d’une nouvelle observation inclut aussi sa variabilité propre."
    }
  ],
  "smsau24": [
    {
      "id": "aggregation-course",
      "aliases": [
        "agrégation",
        "agréger"
      ],
      "source": "Données : manipulation et visualisation · Données_CM3.pdf, p. 17",
      "text": "L’agrégation résume un ensemble de données par une opération comme une somme ou une moyenne. Pour obtenir un résumé par catégorie, on applique le calcul séparément à chaque groupe.",
      "markdown": "### Agrégation de données\n\nL’agrégation résume un ensemble de données par une opération comme une somme ou une moyenne. Pour obtenir un résumé par catégorie, on applique le calcul séparément à chaque groupe."
    },
    {
      "id": "merge-course",
      "aliases": [
        "jointure",
        "fusion",
        "merge"
      ],
      "source": "Données : manipulation et visualisation · Données_CM3.pdf, p. 17 et 25",
      "text": "Une jointure rapproche les lignes de deux tables au moyen d’une clé. Dans l’exemple du cours, une table est enrichie par les noms d’aéroports en utilisant leur code FAA.",
      "markdown": "### Fusion et jointure\n\nUne jointure rapproche les lignes de deux tables au moyen d’une clé. Dans l’exemple du cours, une table est enrichie par les noms d’aéroports en utilisant leur code FAA."
    }
  ],
  "smsau26": [
    {
      "id": "projection-cm",
      "aliases": [
        "projection"
      ],
      "source": "Cours Bases de données.pdf, p. 24 · Projection",
      "text": "La projection conserve les attributs nommés dans l’opération et élimine les tuples devenus identiques dans le modèle relationnel. L’exemple du cours projette la relation Localisation sur le seul attribut pays.",
      "markdown": "### Projection d’une relation\n\nLa projection conserve les attributs nommés dans l’opération et élimine les tuples devenus identiques dans le modèle relationnel. L’exemple du cours projette la relation Localisation sur le seul attribut pays."
    },
    {
      "id": "selection-cm",
      "aliases": [
        "sélection",
        "restriction"
      ],
      "source": "Cours Bases de données.pdf, p. 23 · Restriction",
      "text": "La sélection conserve les tuples qui vérifient un prédicat et conserve le schéma de la relation. Le cours filtre par exemple les localisations dont le pays vaut Chine.",
      "markdown": "### Sélection ou restriction\n\nLa sélection conserve les tuples qui vérifient un prédicat et conserve le schéma de la relation. Le cours filtre par exemple les localisations dont le pays vaut Chine."
    },
    {
      "id": "join-cm",
      "aliases": [
        "jointure",
        "join"
      ],
      "source": "Cours Bases de données.pdf, p. 25 · Jointure",
      "text": "La jointure associe les tuples de deux relations qui vérifient la condition de liaison. Dans le cours, les relations Sommet et Localisation sont associées par le nom du sommet.",
      "markdown": "### Jointure de deux relations\n\nLa jointure associe les tuples de deux relations qui vérifient la condition de liaison. Dans le cours, les relations Sommet et Localisation sont associées par le nom du sommet."
    }
  ],
  "smsbu27": [
    {
      "id": "block-optim",
      "aliases": [
        "optimisation par blocs",
        "nnls",
        "factorisation non négative"
      ],
      "source": "Optimisation · lab2_M1optim.pdf, p. 1–2",
      "text": "Dans la factorisation étudiée, le problème n’est pas convexe conjointement en W et H. En fixant un des deux facteurs, le problème d’optimisation de l’autre devient convexe et se ramène à des moindres carrés sous contrainte de non-négativité.",
      "markdown": "### Optimisation par blocs\n\nDans la factorisation étudiée, le problème n’est pas convexe conjointement en W et H. En fixant un des deux facteurs, le problème d’optimisation de l’autre devient convexe et se ramène à des moindres carrés sous contrainte de non-négativité."
    }
  ],
  "smsbu28": [
    {
      "id": "markov-td",
      "aliases": [
        "propriété de markov",
        "transition",
        "chaîne de markov"
      ],
      "source": "Markov chains · TD1.pdf, p. 1, exercice 1",
      "text": "Dans la chaîne homogène de l’exercice, pᵢⱼ est la probabilité de passer de l’état i à l’état j au pas suivant. Conditionnellement à l’état actuel, connaître les états antérieurs ne change pas cette probabilité de transition.",
      "markdown": "### Propriété de Markov et transition\n\nDans la chaîne homogène de l’exercice, pᵢⱼ est la probabilité de passer de l’état i à l’état j au pas suivant. Conditionnellement à l’état actuel, connaître les états antérieurs ne change pas cette probabilité de transition."
    }
  ],
  "smsbu32": [
    {
      "id": "distance-td",
      "aliases": [
        "manhattan",
        "distance euclidienne"
      ],
      "source": "Classification · TP distances, fiche1.pdf, p. 2, exercice 2",
      "text": "L’exercice compare les deux distances entre des points du plan. Manhattan somme les écarts absolus sur les coordonnées. L’euclidienne prend la racine carrée de la somme des carrés des écarts. La distance de Manhattan est supérieure ou égale à la distance euclidienne.",
      "markdown": "### Distances de Manhattan et euclidienne\n\nL’exercice compare les deux distances entre des points du plan. Manhattan somme les écarts absolus sur les coordonnées. L’euclidienne prend la racine carrée de la somme des carrés des écarts. La distance de Manhattan est supérieure ou égale à la distance euclidienne."
    }
  ],
  "m2-svm": [
    {
      "id": "svm-tp",
      "aliases": [
        "svm",
        "marge",
        "séparateur"
      ],
      "source": "Mathématiques SD 2 · M2DS_MathSD2_tp1.pdf, p. 1–2",
      "text": "Le TP considère deux classes étiquetées −1 et +1. Le séparateur linéaire est défini par w·x + b = 0. Le problème consiste à séparer les classes en maximisant la marge. Les vecteurs de support se situent sur les bords de cette marge dans le cas linéairement séparable.",
      "markdown": "### Séparateur à vaste marge\n\nLe TP considère deux classes étiquetées −1 et +1. Le séparateur linéaire est défini par w·x + b = 0. Le problème consiste à séparer les classes en maximisant la marge. Les vecteurs de support se situent sur les bords de cette marge dans le cas linéairement séparable."
    }
  ]
};

function kkt(source, application) {
  const title = 'Conditions de Karush–Kuhn–Tucker (KKT)';
  const items = [
    'Les conditions **KKT** servent à caractériser un optimum d’un problème sous contraintes à l’aide du lagrangien et de ses multiplicateurs.',
    '- **Stationnarité** : le gradient du lagrangien par rapport aux variables s’annule.',
    '- **Faisabilité primale** : le point satisfait les égalités et les inégalités du problème.',
    '- **Faisabilité duale** : pour des contraintes gᵢ(x) ≤ 0, leurs multiplicateurs λᵢ sont non négatifs.',
    '- **Complémentarité** : λᵢ gᵢ(x) = 0. Une contrainte stricte a un multiplicateur nul.',
    'Dans le cadre convexe et différentiable du cours, sous la condition de Slater, ces conditions caractérisent l’optimum.',
    application,
  ].filter(Boolean);
  return {
    id:'kkt-course', aliases:['kkt','karush kuhn tucker','conditions de karush kuhn tucker'],
    source, text:title + ' ' + items.join(' '),
    markdown:['### ' + title, ...items].join('\n\n'),
  };
}

export const courseNotes = {
  ...passages,
  smsau23:[...regularization.smsau23,...passages.smsau23],
  smsbu28:[...passages.smsbu28,{
    id:'markov-stationarity',
    aliases:['stationnaire','stationnarité','loi invariante','distribution invariante'],
    source:'Markov chains · TD1.pdf, p. 1, ex. 2 et p. 3, ex. 11 · complément de cours : Berkeley, Stat 205B, leçon 4',
    text:'Une distribution stationnaire ou invariante est une probabilité pi qui vérifie pi P = pi. Si la chaîne homogène est initialisée selon pi, chaque état X_n a la même loi pi et le processus est stationnaire. Une trajectoire peut changer d’état. Dans le TD la loi stationnaire à deux états est (beta, alpha) divisée par alpha+beta lorsque cette somme est positive.',
    markdown:[
      '### Chaîne de Markov stationnaire',
      'Pour une chaîne de Markov homogène de matrice de transition $P$, une **loi stationnaire** est une distribution $\\pi$ telle que',
      '$$\\pi P = \\pi.$$',
      'Si la chaîne démarre avec cette loi, $X_n$ a la même distribution $\\pi$ à chaque instant. Les états visités peuvent changer : c’est leur **distribution** qui reste stable.',
      '**Exemple du TD.** Pour deux états, avec des probabilités de changement $\\alpha$ et $\\beta$, la loi stationnaire est $\\pi=(\\beta,\\alpha)/(\\alpha+\\beta)$ si $\\alpha+\\beta>0$.',
    ].join('\n\n'),
  }],
  smsbu27:[kkt('Optimisation M1 · M1DS_optimization_classnotes.pdf, p. 39 du PDF · théorème 5.6'),...passages.smsbu27],
  'm2-svm':[kkt('Mathématiques SD 2 · M2DS_MathSD2_cours.pdf, p. 17–18 du PDF · théorèmes 2.6 et 2.8 ; TP1, p. 2',
    'Dans le TP SVM, la complémentarité aide à montrer que seuls les vecteurs de support interviennent dans le calcul du séparateur.'),...passages['m2-svm']],
};
