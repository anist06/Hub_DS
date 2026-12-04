const llmModules = [
  {
    "id": "tokens",
    "title": "Tokenisation",
    "week": "01",
    "source": "slides/week_1_intro.pdf",
    "cards": [
      {
        "id": "sous-mots",
        "question": "Pourquoi découper les mots en sous-mots ?",
        "answer": "Pour représenter des mots rares avec des unités partagées.",
        "options": [
          "Pour représenter des mots rares avec des unités partagées.",
          "Pour garantir un token par mot.",
          "Pour rendre l’ordre des mots inutile."
        ]
      },
      {
        "id": "contexte",
        "question": "Que limite la fenêtre de contexte ?",
        "answer": "Le nombre de tokens traitables dans un contexte.",
        "options": [
          "Le nombre de tokens traitables dans un contexte.",
          "Le nombre de classes d’un modèle.",
          "La taille du vocabulaire du tokenizer."
        ]
      }
    ]
  },
  {
    "id": "hf",
    "title": "Hugging Face",
    "week": "02",
    "source": "slides/week_2_huggingface.pdf",
    "cards": [
      {
        "id": "pipeline",
        "question": "Que regroupe une pipeline Hugging Face ?",
        "answer": "Le prétraitement, l’inférence et le post-traitement.",
        "options": [
          "Le prétraitement, l’inférence et le post-traitement.",
          "L’annotation manuelle du corpus.",
          "La réécriture des poids à chaque appel."
        ]
      },
      {
        "id": "padding",
        "question": "Pourquoi utiliser le padding dans un lot ?",
        "answer": "Pour mettre les séquences à une longueur commune.",
        "options": [
          "Pour mettre les séquences à une longueur commune.",
          "Pour supprimer les tokens fréquents.",
          "Pour réduire la taille du vocabulaire."
        ]
      }
    ]
  },
  {
    "id": "tools",
    "title": "Prompts et outils",
    "week": "03",
    "source": "slides/week_3_effective_llm_use.pdf",
    "cards": [
      {
        "id": "json",
        "question": "Pourquoi valider une sortie structurée ?",
        "answer": "Pour détecter les champs absents ou au mauvais format avant usage.",
        "options": [
          "Pour détecter les champs absents ou au mauvais format avant usage.",
          "Pour garantir que chaque fait est vrai.",
          "Pour supprimer le besoin de mesurer les erreurs."
        ]
      },
      {
        "id": "agent",
        "question": "Que fait une boucle d’agent après un échec d’outil ?",
        "answer": "Elle exploite le retour de l’outil pour réviser ou s’arrêter.",
        "options": [
          "Elle exploite le retour de l’outil pour réviser ou s’arrêter.",
          "Elle considère toujours l’action comme réussie.",
          "Elle efface le critère de réussite."
        ]
      }
    ]
  },
  {
    "id": "classification",
    "title": "Classification",
    "week": "04",
    "source": "slides/week_4_classification.pdf",
    "cards": [
      {
        "id": "recall",
        "question": "Que mesure le rappel d’une classe ?",
        "answer": "La part des vrais exemples de la classe correctement détectés.",
        "options": [
          "La part des vrais exemples de la classe correctement détectés.",
          "La part des prédictions de la classe qui sont correctes.",
          "La proportion de cette classe dans les données."
        ]
      },
      {
        "id": "baseline",
        "question": "Pourquoi garder un jeu de test séparé ?",
        "answer": "Pour estimer la performance sur des données non utilisées pour ajuster le modèle.",
        "options": [
          "Pour estimer la performance sur des données non utilisées pour ajuster le modèle.",
          "Pour choisir les réglages sur le test à chaque essai.",
          "Pour augmenter artificiellement les exemples d’entraînement."
        ]
      }
    ]
  },
  {
    "id": "rag",
    "title": "RAG et recherche",
    "week": "05",
    "source": "slides/week_5_rag.pdf",
    "cards": [
      {
        "id": "retrieval",
        "question": "À quoi sert la recherche dans un RAG ?",
        "answer": "À retrouver les passages pertinents à fournir au modèle.",
        "options": [
          "À retrouver les passages pertinents à fournir au modèle.",
          "À entraîner le modèle à chaque question.",
          "À remplacer la validation des réponses."
        ]
      },
      {
        "id": "bm25",
        "question": "Sur quoi s’appuie principalement BM25 ?",
        "answer": "Sur les termes partagés entre la requête et le document, pondérés.",
        "options": [
          "Sur les termes partagés entre la requête et le document, pondérés.",
          "Sur la distance entre deux images.",
          "Sur les prédictions d’un classifieur supervisé."
        ]
      }
    ]
  }
];

const masterSubjects = [
  {
    "id": "linear",
    "track": "math",
    "title": "Algèbre linéaire",
    "source": "Fiche de démonstration · à rattacher au support du master",
    "cards": [
      {
        "id": "rank",
        "question": "Pour une matrice réelle A de taille m × n, que vaut dim ker(A) ?",
        "answer": "n − rang(A).",
        "options": [
          "n − rang(A).",
          "m − rang(A).",
          "n + rang(A)."
        ]
      },
      {
        "id": "sym",
        "question": "Quel résultat vaut pour toute matrice réelle symétrique ?",
        "answer": "Elle est diagonalisable dans une base orthonormée.",
        "options": [
          "Elle est diagonalisable dans une base orthonormée.",
          "Toutes ses valeurs propres sont positives.",
          "Elle est toujours inversible."
        ]
      }
    ]
  },
  {
    "id": "optim",
    "track": "math",
    "title": "Optimisation",
    "source": "Fiche de démonstration · à rattacher au support du master",
    "cards": [
      {
        "id": "convex",
        "question": "Pour une fonction convexe différentiable sur ℝⁿ, que garantit un gradient nul ?",
        "answer": "Un minimum global.",
        "options": [
          "Un minimum global.",
          "Un maximum global.",
          "Un unique minimum global."
        ]
      }
    ]
  },
  {
    "id": "prob",
    "track": "stats",
    "title": "Probabilités",
    "source": "Fiche de démonstration · à rattacher au support du master",
    "cards": [
      {
        "id": "variance",
        "question": "Quelle est Var(X + Y) si X et Y sont indépendantes et de variance finie ?",
        "answer": "Var(X) + Var(Y).",
        "options": [
          "Var(X) + Var(Y).",
          "Var(X) × Var(Y).",
          "Var(X) − Var(Y)."
        ]
      },
      {
        "id": "bayes",
        "question": "Que vaut P(A | B) si P(B) > 0 ?",
        "answer": "P(B | A) P(A) / P(B), lorsque P(A) > 0.",
        "options": [
          "P(B | A) P(A) / P(B), lorsque P(A) > 0.",
          "P(A) / P(B) pour tous A et B.",
          "P(A) P(B)."
        ]
      }
    ]
  },
  {
    "id": "inference",
    "track": "stats",
    "title": "Inférence statistique",
    "source": "Fiche de démonstration · à rattacher au support du master",
    "cards": [
      {
        "id": "pvalue",
        "question": "Que mesure une p-valeur sous H₀ ?",
        "answer": "La probabilité d’une statistique au moins aussi extrême que celle observée, selon le test.",
        "options": [
          "La probabilité d’une statistique au moins aussi extrême que celle observée, selon le test.",
          "La probabilité que H₀ soit vraie.",
          "La taille de l’effet observé."
        ]
      }
    ]
  },
  {
    "id": "ml",
    "track": "data",
    "title": "Apprentissage statistique",
    "source": "Fiche de démonstration · à rattacher au support du master",
    "cards": [
      {
        "id": "leak",
        "question": "Sur quelles données ajuste-t-on la standardisation avant un test final ?",
        "answer": "Sur les données d’entraînement uniquement.",
        "options": [
          "Sur les données d’entraînement uniquement.",
          "Sur les données de test uniquement.",
          "Sur toutes les données avant la séparation."
        ]
      }
    ]
  },
  {
    "id": "sql",
    "track": "data",
    "title": "Bases de données",
    "source": "Fiche de démonstration · à rattacher au support du master",
    "cards": [
      {
        "id": "joins",
        "question": "Quelles lignes un LEFT JOIN conserve-t-il ?",
        "answer": "Toutes les lignes de gauche, même sans correspondance à droite.",
        "options": [
          "Toutes les lignes de gauche, même sans correspondance à droite.",
          "Uniquement les lignes avec correspondance.",
          "Toutes les lignes de droite uniquement."
        ]
      }
    ]
  }
];

export const tracks = [
  {id:'math', title:'Mathématiques'},
  {id:'stats', title:'Statistiques'},
  {id:'data', title:'Data science'},
];

const m2Packs = [
  {
    "id": "m2-svm",
    "track": "math",
    "title": "SVM et noyaux · Marmin",
    "source": "Supports M2 fournis",
    "cards": [
      {
        "id": "gamma",
        "question": "Dans le TP SVM, que change une hausse de γ pour le noyau RBF ?",
        "answer": "Elle rend l’influence d’un point plus locale.",
        "options": [
          "Elle rend l’influence d’un point plus locale.",
          "Elle augmente la portée de l’influence d’un point.",
          "Elle transforme le noyau en noyau linéaire."
        ],
        "source": "Marmin · TP1 SVM, README partie 3, noyau RBF"
      },
      {
        "id": "scaling",
        "question": "Sur quelles données le TP SVM ajuste-t-il la standardisation ?",
        "answer": "Sur l’entraînement uniquement, dans la pipeline.",
        "options": [
          "Sur l’entraînement uniquement, dans la pipeline.",
          "Sur le test uniquement.",
          "Sur toutes les données avant la séparation."
        ],
        "source": "Marmin · TP1 SVM, README partie 3, méthode"
      }
    ]
  },
  {
    "id": "m2-decisions",
    "track": "stats",
    "title": "Décision et validation · Pudlo",
    "source": "Supports M2 fournis",
    "cards": [
      {
        "id": "risk",
        "question": "Le choix d’une prédiction optimale dépend de quel élément ?",
        "answer": "De la fonction de perte et de la distribution conditionnelle.",
        "options": [
          "De la fonction de perte et de la distribution conditionnelle.",
          "Du nombre de plis seulement.",
          "De la taille du fichier d’entrée."
        ],
        "source": "Pudlo · 01_decision_theory.ipynb, objectifs"
      },
      {
        "id": "validation",
        "question": "Pourquoi auditer les flux d’information dans une validation ?",
        "answer": "Une information issue du jeu d’évaluation peut rendre le score trop optimiste.",
        "options": [
          "Une information issue du jeu d’évaluation peut rendre le score trop optimiste.",
          "Une fuite garantit un score plus faible.",
          "Le choix du découpage ne peut pas affecter le score."
        ],
        "source": "Pudlo · 03_generalization_validation.ipynb, mission"
      }
    ]
  },
  {
    "id": "m2-missing",
    "track": "stats",
    "title": "Données manquantes · Lorenzo",
    "source": "Supports M2 fournis",
    "cards": [
      {
        "id": "impute",
        "question": "Quelles incertitudes l’imputation multiple représente-t-elle dans le TP4 ?",
        "answer": "L’incertitude sur la covariance et celle des valeurs manquantes conditionnellement à cette covariance.",
        "options": [
          "L’incertitude sur la covariance et celle des valeurs manquantes conditionnellement à cette covariance.",
          "Uniquement l’incertitude sur les lignes entièrement observées.",
          "Uniquement l’incertitude sur le nombre de variables."
        ],
        "source": "Lorenzo · corrigé TP4, imputation propre"
      }
    ]
  },
  {
    "id": "m2-ddpm",
    "track": "data",
    "title": "Diffusion DDPM · Richard",
    "source": "Supports M2 fournis",
    "cards": [
      {
        "id": "schedule",
        "question": "Quel est le rôle du calendrier de bruit dans le TP DDPM ?",
        "answer": "Fixer la quantité de bruit ajoutée à chaque étape du processus direct.",
        "options": [
          "Fixer la quantité de bruit ajoutée à chaque étape du processus direct.",
          "Déterminer les étiquettes des gaussiennes.",
          "Choisir la proportion d’exemples de validation."
        ],
        "source": "Richard · ddpm.ipynb, partie 2"
      },
      {
        "id": "labels",
        "question": "Comment le TP DDPM utilise-t-il les étiquettes des composantes ?",
        "answer": "Pour la visualisation, tandis que le modèle s’entraîne sur les coordonnées seules.",
        "options": [
          "Pour la visualisation, tandis que le modèle s’entraîne sur les coordonnées seules.",
          "Comme cible du DDPM à chaque étape.",
          "Pour exclure une des quatre composantes."
        ],
        "source": "Richard · ddpm.ipynb, question 1"
      }
    ]
  }
];
export const courses = [
  ...masterSubjects,
  ...m2Packs,
  ...llmModules.map(module => ({...module, track:'data', subject:'LLM & Data Science'})),
];
