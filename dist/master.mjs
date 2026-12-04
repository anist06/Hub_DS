export const programme = {
  source: 'https://formations.univ-amu.fr/fr/all/5SMS/PRSMS5C2?ens=1',
  year: '2026–2027',
  title: 'Mathématiques appliquées, statistique · Data science',
  campus: 'Marseille Saint-Charles',
  ects: 120,
  layout: 'En M1, des enseignements communs et des UE de parcours. En M2, des enseignements spécialisés. Chaque semestre vaut 30 ECTS.',
};

const m1Supports = {
  SMSAU20: {practice:'smsau20', support:'Lecture_1.pdf'},
  SMSAU21: {practice:'smsau21', support:'00_problems.pdf'},
  SMSAU23: {practice:'smsau23', support:'Chapitres 1 à 3 · régression simple, multiple et compléments'},
  SMSAU24: {practice:'smsau24', support:'Données_CM3.pdf'},
  SMSAU26: {practice:'smsau26', support:'Cours Bases de données.pdf'},
  SMSBU27: {practice:'smsbu27', support:'lab2_M1optim.pdf'},
  SMSBU28: {practice:'smsbu28', support:'TD1.pdf'},
  SMSBU32: {practice:'smsbu32', support:'fiche1.pdf'},
};
const m2Supports = {
  SMSCU65: {chooseModule:true},
  SMSCU66: {practice:'m2-llm-project', support:'Large Language Models in Data Science · semaines 1 à 6'},
  SMSCU67: {chooseModule:true},
  SMSCU68: {chooseModule:true},
  SMSDU27: {practice:'m2-simulation', support:'Stochastic Modeling and Simulation for Data Science · six séances'},
};

const m2Modules = {
  SMSCU65: [
    {code:'SMSC65A', title:'Informatique SD 1 · Apprentissage automatique', practice:'m2-cs-intro', support:'Science des données 1 – M2 DS et TD'},
    {code:'SMSC65B', title:'Informatique SD 2'},
  ],
  SMSCU66: [
    {code:'SMSCU66-PYTHON', title:'Programmation Python', practice:'m2-python', support:'Six supports Python pour la science des données', local:true},
  ],
  SMSCU67: [
    {code:'SMSC56A', title:'Mathématiques de la science des données 1', practice:'m2-ddpm', support:'Cours et TP · diffusion DDPM, VAE, débruitage et Plug-and-Play'},
    {code:'SMSC67A', title:'Mathématiques de la science des données 2', practice:'m2-svm', support:'Optimisation sous contraintes et TP SVM'},
  ],
  SMSCU68: [
    {code:'SMSC57A', title:'Statistique de la science des données 1', practice:'m2-decisions', support:'Décision, validation, arbres, forêts et calibration'},
    {code:'SMSC68A', title:'Statistique de la science des données 2', practice:'m2-missing', support:'CM 1–4 et TP · EM, données manquantes et imputation'},
    {
      code:'SMSCU68-JC', title:'Journal club', practice:'m2-journal', support:'Articles scientifiques', local:true,
      readings:[
        {title:'How to Define and Execute Your Data and AI Strategy', prompt:'Quel cas d’usage choisirais-tu en priorité, et sur quels critères ?'},
        {title:'A Balanced Perspective on Prediction and Inference for Data Science in Industry', prompt:'Dans quel cas un bon score prédictif ne suffit-il pas pour répondre à la question posée ?'},
      ],
    },
  ],
};

export const units = [
  {
    "semester": 1,
    "code": "SMSAU23",
    "title": "Modèle linéaire",
    "ects": 3
  },
  {
    "semester": 1,
    "code": "SMSAU24",
    "title": "Données : manipulation et visualisation",
    "ects": 3
  },
  {
    "semester": 1,
    "code": "SMSAU25",
    "title": "Projet intégré"
  },
  {
    "semester": 1,
    "code": "SMSAU26",
    "title": "Base de données SQL et algèbre relationelle",
    "ects": 3,
    "practice": "sql"
  },
  {
    "semester": 1,
    "code": "SMSAU20",
    "title": "Applied mathematics",
    "ects": 6,
    "practice": "linear"
  },
  {
    "semester": 1,
    "code": "SMSAU21",
    "title": "Statistics",
    "ects": 6,
    "practice": "prob"
  },
  {
    "semester": 1,
    "code": "SMSAU27",
    "title": "Science des données",
    "ects": 2
  },
  {
    "semester": 1,
    "code": "SMSAU28",
    "title": "Anglais 1"
  },
  {
    "semester": 1,
    "code": "SMSAU29",
    "title": "Professionnalisation 1"
  },
  {
    "semester": 2,
    "code": "SMSBU30",
    "title": "Computational statistics",
    "ects": 3
  },
  {
    "semester": 2,
    "code": "SMSBU31",
    "title": "Apprentissage statistique et réseau de neurones",
    "ects": 3,
    "practice": "ml"
  },
  {
    "semester": 2,
    "code": "SMSBU32",
    "title": "Classification",
    "ects": 3
  },
  {
    "semester": 2,
    "code": "SMSBU33",
    "title": "Travail encadré de recherche"
  },
  {
    "semester": 2,
    "code": "SMSBU27",
    "title": "Optimization",
    "practice": "optim",
    "optional": true
  },
  {
    "semester": 2,
    "code": "SMSBU28",
    "title": "Markov chains and stochatic models",
    "ects": 3,
    "optional": true
  },
  {
    "semester": 2,
    "code": "SMSBU29",
    "title": "Mathematical statistics",
    "practice": "inference",
    "optional": true
  },
  {
    "semester": 2,
    "code": "SMSBU34",
    "title": "Statistique textuelle",
    "ects": 3,
    "optional": true
  },
  {
    "semester": 2,
    "code": "SMSBU35",
    "title": "Anglais 2"
  },
  {
    "semester": 2,
    "code": "SMSBU36",
    "title": "Professionnalisation 2"
  },
  {
    "semester": 2,
    "code": "SMSBU37",
    "title": "Stage"
  },
  {
    "semester": 3,
    "code": "SMSCU65",
    "title": "Informatique de la science des données"
  },
  {
    "semester": 3,
    "code": "SMSCU66",
    "title": "Mener un projet scientifique en science des données",
    "ects": 6
  },
  {
    "semester": 3,
    "code": "SMSCU67",
    "title": "Mathématiques de la science des données",
    "practice": "m2-svm", "support": "TP SVM · Mathématiques SD 2"
  },
  {
    "semester": 3,
    "code": "SMSCU68",
    "title": "Statistique de la science des données"
  },
  {
    "semester": 3,
    "code": "SMSCU69",
    "title": "Monde professionnel de la science des données",
    "ects": 3
  },
  {
    "semester": 3,
    "code": "SMSCU70",
    "title": "Anglais 3"
  },
  {
    "semester": 4,
    "code": "SMSDU24",
    "title": "Renfort statistique 1",
    "ects": 3,
    "optional": true
  },
  {
    "semester": 4,
    "code": "SMSDU25",
    "title": "Renfort statistique 2",
    "ects": 3,
    "optional": true
  },
  {
    "semester": 4,
    "code": "SMSDU26",
    "title": "Renfort informatique 1",
    "optional": true
  },
  {
    "semester": 4,
    "code": "SMSDU27",
    "title": "Renfort informatique 2",
    "ects": 3,
    "optional": true
  },
  {
    "semester": 4,
    "code": "SMSDU28",
    "title": "Renfort signal-image 1",
    "ects": 3,
    "optional": true
  },
  {
    "semester": 4,
    "code": "SMSDU29",
    "title": "Renfort signal-image 2",
    "ects": 3,
    "optional": true
  },
  {
    "semester": 4,
    "code": "SMSDU30",
    "title": "Stage ou alternance"
  }
].flatMap(unit => [
  {...unit, ...m1Supports[unit.code], ...m2Supports[unit.code]},
  ...(m2Modules[unit.code] ?? []).map(module => ({semester:unit.semester,parent:unit.code,...module})),
]);

export const orientation = [
  { title: 'Stage', text: 'La maquette annonce deux mois en M1 et quatre à six mois en M2 pour le stage. Le S4 prévoit un choix entre stage et alternance. Confirmer les dates et la durée de votre promotion avec le secrétariat.',
    source: programme.source },
  { title: 'Alternance', text: 'Le parcours Data Science prévoit l’apprentissage et le contrat de professionnalisation en M2. Demandez le calendrier de votre promotion au secrétariat avant de vous engager.',
    source: 'https://sciences.univ-amu.fr/fr/formation/masters/master-mathematiques-appliquees-statistique/parcours-data-sciences' },
  { title: 'Thèse', text: 'L’ED 184 présente les conditions pour poursuivre en mathématiques ou en informatique. Identifiez un sujet, une direction et un financement, puis contactez l’école doctorale. L’I2M et le LIS sont deux points d’entrée.',
    source: 'https://ecole-doctorale-184.univ-amu.fr/fr/futur-doctorant/admission-requirements' },
  { title: 'Débouchés', text: 'AMU cite notamment data scientist, data analyst, ingénieur des données et ingénieur en traitement du signal ou de l’image.',
    source: programme.source },
];
