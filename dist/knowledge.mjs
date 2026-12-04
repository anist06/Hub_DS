import { semester3Cards } from './m2-semester3.mjs';
import { m2Cards, newM2Courses } from './m2-practice.mjs';
import { supplementalCards } from './ue-practice.mjs';

const llmModules = [
  {
    "id": "tokens",
    "title": "Tokenisation",
    "week": "01",
    "source": "docs/notes-llm.md",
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
    "source": "docs/notes-llm.md",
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
    "source": "docs/notes-llm.md",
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
    "source": "docs/notes-llm.md",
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
    "source": "docs/notes-llm.md",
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
    "title": "SVM et noyaux",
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
        "source": "TP1 SVM, README partie 3, noyau RBF"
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
        "source": "TP1 SVM, README partie 3, méthode"
      }
    ]
  },
  {
    "id": "m2-decisions",
    "track": "stats",
    "title": "Décision et validation",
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
        "source": "01_decision_theory.ipynb, objectifs"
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
        "source": "03_generalization_validation.ipynb, mission"
      }
    ]
  },
  {
    "id": "m2-missing",
    "track": "stats",
    "title": "Données manquantes",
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
        "source": "corrigé TP4, imputation propre"
      }
    ]
  },
  {
    "id": "m2-ddpm",
    "track": "data",
    "title": "Diffusion DDPM",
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
        "source": "ddpm.ipynb, partie 2"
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
        "source": "ddpm.ipynb, question 1"
      }
    ]
  }
];
const m1Packs = [
  {
    "id": "smsau20",
    "track": "math",
    "title": "Applied mathematics · M1",
    "source": "Lecture_1.pdf",
    "cards": [
      {
        "id": "rank",
        "question": "Pour une application linéaire de ℝⁿ vers ℝᵐ, que donne le théorème du rang ?",
        "answer": "dim(ker f) + rang(f) = n.",
        "options": [
          "dim(ker f) + rang(f) = n.",
          "dim(ker f) + rang(f) = m.",
          "dim(ker f) = rang(f)."
        ],
        "source": "Lecture_1.pdf · p. 14, théorème 1.5"
      }
    ]
  },
  {
    "id": "smsau21",
    "track": "stats",
    "title": "Statistics · M1",
    "source": "00_problems.pdf",
    "cards": [
      {
        "id": "ci",
        "question": "Dans le TD de régression, que quantifie l’intervalle de confiance de la pente ?",
        "answer": "L’incertitude d’estimation du coefficient de pente.",
        "options": [
          "L’incertitude d’estimation du coefficient de pente.",
          "La dispersion de toutes les réponses individuelles autour de la droite.",
          "La probabilité que chaque observation soit sur la droite."
        ],
        "source": "00_problems.pdf · p. 1, exercice sur la pente"
      }
    ]
  },
  {
    "id": "smsau23",
    "track": "stats",
    "title": "Modèle linéaire · M1",
    "source": "Chapitre 1 · Régression linéaire simple",
    "cards": [
      {
        "id": "ols",
        "question": "Quel critère minimise le fit par moindres carrés ordinaires ?",
        "answer": "La somme des carrés des écarts entre valeurs observées et ajustées.",
        "options": [
          "La somme des carrés des écarts entre valeurs observées et ajustées.",
          "La somme des valeurs absolues des écarts.",
          "Le plus grand écart absolu."
        ],
        "source": "Chapitre 1 · Régression linéaire simple · p. 23–24"
      },
      {
        "id": "resid",
        "question": "Comment calcule-t-on le résidu d’une observation ?",
        "answer": "Valeur observée moins valeur ajustée.",
        "options": [
          "Valeur observée moins valeur ajustée.",
          "Valeur ajustée moins moyenne des prédictions.",
          "Valeur observée moins vraie moyenne conditionnelle."
        ],
        "source": "Chapitre 1 · Régression linéaire simple · p. 2, objectifs sur les résidus"
      }
    ]
  },
  {
    "id": "smsau24",
    "track": "data",
    "title": "Données : manipulation et visualisation · M1",
    "source": "Données_CM3.pdf",
    "cards": [
      {
        "id": "aggregation",
        "question": "Quelle opération produit une moyenne par catégorie ?",
        "answer": "Regrouper les observations par catégorie, puis agréger par moyenne.",
        "options": [
          "Regrouper les observations par catégorie, puis agréger par moyenne.",
          "Trier les observations décroissantes.",
          "Joindre une seconde table sans agrégation."
        ],
        "source": "Données_CM3.pdf · p. 17, agrégation"
      },
      {
        "id": "join",
        "question": "Dans l’exemple avec la table airports, à quoi sert la jointure ?",
        "answer": "Associer les noms d’aéroports aux lignes à partir du code commun.",
        "options": [
          "Associer les noms d’aéroports aux lignes à partir du code commun.",
          "Trier les aéroports par ordre alphabétique.",
          "Calculer une moyenne sur les noms d’aéroports."
        ],
        "source": "Données_CM3.pdf · p. 25, exemple merge"
      }
    ]
  },
  {
    "id": "smsau26",
    "track": "data",
    "title": "SQL et algèbre relationnelle · M1",
    "source": "Cours Bases de données.pdf",
    "cards": [
      {
        "id": "project",
        "question": "En algèbre relationnelle, quelle opération retient certains attributs ?",
        "answer": "La projection.",
        "options": [
          "La projection.",
          "La sélection.",
          "Le produit cartésien."
        ],
        "source": "Cours Bases de données.pdf · p. 23–24"
      },
      {
        "id": "select",
        "question": "Quelle opération retient les tuples qui vérifient un prédicat ?",
        "answer": "La sélection.",
        "options": [
          "La sélection.",
          "La projection.",
          "Le renommage."
        ],
        "source": "Cours Bases de données.pdf · p. 23"
      }
    ]
  },
  {
    "id": "smsbu27",
    "track": "math",
    "title": "Optimization · M1",
    "source": "lab2_M1optim.pdf",
    "cards": [
      {
        "id": "blocks",
        "question": "Dans le TP, pourquoi fixe-t-on un facteur à la fois ?",
        "answer": "Chaque sous-problème devient convexe lorsque l’autre facteur est fixé.",
        "options": [
          "Chaque sous-problème devient convexe lorsque l’autre facteur est fixé.",
          "Le problème conjoint est alors prouvé strictement convexe.",
          "Cela impose de résoudre les deux sous-problèmes sans contrainte."
        ],
        "source": "lab2_M1optim.pdf · p. 1–2, optimisation par blocs"
      }
    ]
  },
  {
    "id": "smsbu28",
    "track": "math",
    "title": "Markov chains · M1",
    "source": "TD1.pdf",
    "cards": [
      {
        "id": "transition",
        "question": "Dans la convention du TD, que représente pᵢⱼ ?",
        "answer": "La probabilité d’aller en j au prochain pas sachant que l’état courant est i.",
        "options": [
          "La probabilité d’aller en j au prochain pas sachant que l’état courant est i.",
          "La probabilité d’être initialement en i et j en même temps.",
          "La probabilité de rester en i pour toujours."
        ],
        "source": "TD1.pdf · p. 1, matrice de transition"
      }
    ]
  },
  {
    "id": "smsbu32",
    "track": "stats",
    "title": "Classification · M1",
    "source": "fiche1.pdf",
    "cards": [
      {
        "id": "distance",
        "question": "Pour les points (0,0) et (3,4), quelles sont les distances euclidienne puis de Manhattan ?",
        "answer": "5 puis 7.",
        "options": [
          "5 puis 7.",
          "7 puis 5.",
          "25 puis 7."
        ],
        "source": "fiche1.pdf · p. 2, exercice 2 adapté"
      }
    ]
  }
];
const sqlQuiz = [
  {
    "id": "selection-predicate",
    "difficulty": 1,
    "question": "Quel opérateur permet de conserver seulement les lignes dont la ville vaut Marseille ?",
    "answer": "La sélection.",
    "options": [
      "La sélection.",
      "La projection.",
      "Le produit cartésien."
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "row-column",
    "difficulty": 1,
    "question": "Que change une projection sur le schéma résultat ?",
    "answer": "Elle conserve seulement les attributs demandés.",
    "options": [
      "Elle conserve seulement les attributs demandés.",
      "Elle ajoute un attribut pour chaque tuple.",
      "Elle conserve une ligne par valeur de clé primaire dans tous les cas."
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "join-role",
    "difficulty": 1,
    "question": "À quoi sert le prédicat d’une jointure entre deux tables ?",
    "answer": "À préciser quelles lignes des deux tables peuvent être associées.",
    "options": [
      "À préciser quelles lignes des deux tables peuvent être associées.",
      "À fixer le nombre maximal de colonnes projetées.",
      "À définir l’ordre d’affichage des lignes."
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "cart-size",
    "difficulty": 1,
    "question": "Si R a 3 lignes et S en a 4, combien leur produit cartésien contient-il de paires ?",
    "answer": "12",
    "options": [
      "12",
      "7",
      "4"
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "inner-keeps",
    "difficulty": 1,
    "question": "Une jointure interne entre deux tables conserve quelles paires ?",
    "answer": "Celles qui satisfont le prédicat de jointure.",
    "options": [
      "Celles qui satisfont le prédicat de jointure.",
      "Toutes les paires possibles.",
      "Les lignes gauches sans correspondance uniquement."
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "names-filter",
    "difficulty": 2,
    "question": "Dans SQL, quelle requête retourne uniquement le nom des étudiants de M1 ?",
    "answer": "SELECT nom FROM etudiants WHERE niveau = 'M1'",
    "options": [
      "SELECT nom FROM etudiants WHERE niveau = 'M1'",
      "SELECT niveau FROM etudiants WHERE nom = 'M1'",
      "SELECT nom FROM etudiants GROUP BY niveau"
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "join-on",
    "difficulty": 2,
    "question": "Une commande porte client_id et un client porte id. Quel prédicat associe chaque commande à son client ?",
    "answer": "commandes.client_id = clients.id",
    "options": [
      "commandes.client_id = clients.id",
      "commandes.id = clients.id",
      "commandes.client_id IS NULL"
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "left-zero",
    "difficulty": 2,
    "question": "Pour garder les clients sans commande dans le résultat, quelle jointure partant des clients choisir ?",
    "answer": "LEFT JOIN commandes",
    "options": [
      "LEFT JOIN commandes",
      "INNER JOIN commandes",
      "CROSS JOIN commandes"
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "multi-match",
    "difficulty": 2,
    "question": "Une ligne client correspond à trois lignes commandes. Combien de paires une jointure interne produit-elle pour ce client ?",
    "answer": "3",
    "options": [
      "3",
      "1",
      "0"
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "sql-dedup",
    "difficulty": 2,
    "question": "Quelle expression SQL retourne les villes en supprimant les doublons ?",
    "answer": "SELECT DISTINCT ville FROM clients",
    "options": [
      "SELECT DISTINCT ville FROM clients",
      "SELECT ville FROM clients ORDER BY ville",
      "SELECT ville FROM clients WHERE ville IS NOT NULL"
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "where-both",
    "difficulty": 2,
    "question": "Quel prédicat sélectionne les commandes payées de plus de 100 euros ?",
    "answer": "statut = 'payée' AND montant > 100",
    "options": [
      "statut = 'payée' AND montant > 100",
      "statut = 'payée' OR montant > 100",
      "statut = 'payée' AND montant >= 100"
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "left-count",
    "difficulty": 2,
    "question": "Combien de lignes donne un LEFT JOIN pour un client sans commande, avant tout filtrage ?",
    "answer": "1 ligne, avec les colonnes de commande à NULL.",
    "options": [
      "1 ligne, avec les colonnes de commande à NULL.",
      "0 ligne.",
      "1 ligne par commande des autres clients."
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "where-null",
    "difficulty": 3,
    "question": "Pourquoi WHERE commandes.statut = 'payée' après un LEFT JOIN élimine-t-il les clients sans commande ?",
    "answer": "Le statut vaut NULL pour eux et le prédicat n’est pas vrai.",
    "options": [
      "Le statut vaut NULL pour eux et le prédicat n’est pas vrai.",
      "La projection supprime automatiquement les colonnes NULL.",
      "LEFT JOIN demande toujours au moins une commande."
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "on-filter",
    "difficulty": 3,
    "question": "Où placer le filtre sur les commandes payées pour garder aussi les clients qui n’en ont aucune ?",
    "answer": "Dans la condition ON du LEFT JOIN.",
    "options": [
      "Dans la condition ON du LEFT JOIN.",
      "Dans WHERE, avec seulement statut = 'payée'.",
      "Dans ORDER BY, avant le tri par client."
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "count-null",
    "difficulty": 3,
    "question": "Après LEFT JOIN, comment compter les commandes par client si commandes.id est une clé primaire ?",
    "answer": "COUNT(commandes.id), car les NULL ne sont pas comptés.",
    "options": [
      "COUNT(commandes.id), car les NULL ne sont pas comptés.",
      "COUNT(*), car les lignes sans commande sont automatiquement exclues.",
      "COUNT(clients.id), car les identifiants clients deviennent NULL."
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "where-or-miss",
    "difficulty": 3,
    "question": "Un client a uniquement une commande impayée. Pourquoi WHERE statut = 'payée' OR commandes.id IS NULL peut-il l’exclure ?",
    "answer": "Sa ligne a déjà une correspondance impayée, donc aucun identifiant NULL n’est généré.",
    "options": [
      "Sa ligne a déjà une correspondance impayée, donc aucun identifiant NULL n’est généré.",
      "LEFT JOIN crée toujours une ligne NULL supplémentaire par client.",
      "Le test IS NULL est vrai pour toute commande impayée."
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "same-name",
    "difficulty": 3,
    "question": "Deux clients distincts ont le même nom. Quelle clé permet de calculer des totaux séparés ?",
    "answer": "clients.id",
    "options": [
      "clients.id",
      "clients.nom uniquement",
      "commandes.statut"
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "right-filter",
    "difficulty": 3,
    "question": "Quel test repère les clients sans commande après LEFT JOIN, si commandes.id est une clé primaire ?",
    "answer": "WHERE commandes.id IS NULL",
    "options": [
      "WHERE commandes.id IS NULL",
      "WHERE clients.id IS NULL",
      "WHERE commandes.id = NULL"
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  },
  {
    "id": "duplicate-join",
    "difficulty": 3,
    "question": "Pourquoi joindre uniquement sur la ville peut-il multiplier les lignes inattendues ?",
    "answer": "Plusieurs lignes peuvent partager la même ville dans chacune des tables.",
    "options": [
      "Plusieurs lignes peuvent partager la même ville dans chacune des tables.",
      "La jointure élimine toujours les doublons de ville.",
      "Une ville impose une correspondance unique par définition."
    ],
    "source": "Exercice original · SQL et algèbre relationnelle · sélection, projection et jointure"
  }
];
const linearModelQuiz = [
  {
    "id": "slope",
    "difficulty": 1,
    "question": "Dans le modèle moyen β₀ + β₁x, que mesure β₁ ?",
    "answer": "La variation de la réponse moyenne quand x augmente d’une unité.",
    "options": [
      "La variation de la réponse moyenne quand x augmente d’une unité.",
      "La réponse moyenne quand x vaut zéro.",
      "La variance des erreurs."
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 1 · pente de la droite"
  },
  {
    "id": "intercept",
    "difficulty": 1,
    "question": "Que représente β₀ dans le modèle moyen β₀ + β₁x ?",
    "answer": "La réponse moyenne modélisée pour x = 0.",
    "options": [
      "La réponse moyenne modélisée pour x = 0.",
      "La pente de la droite.",
      "La somme des résidus au carré."
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 1 · droite de régression"
  },
  {
    "id": "mean-fit",
    "difficulty": 1,
    "question": "Quel intervalle cible la réponse moyenne en x₀ ?",
    "answer": "Un intervalle de confiance pour la réponse moyenne.",
    "options": [
      "Un intervalle de confiance pour la réponse moyenne.",
      "Un intervalle de prédiction d’une nouvelle observation.",
      "Un intervalle de confiance pour la pente seulement."
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 1 · p. 42–45"
  },
  {
    "id": "multi",
    "difficulty": 1,
    "question": "Dans une régression avec deux covariables, combien de coefficients comprend le modèle additif avec constante ?",
    "answer": "Trois.",
    "options": [
      "Trois.",
      "Deux.",
      "Quatre."
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 2 · modèle additif"
  },
  {
    "id": "model-criteria",
    "difficulty": 1,
    "question": "Quels critères sont présentés pour comparer des modèles en pénalisant leur complexité ?",
    "answer": "AIC et BIC.",
    "options": [
      "AIC et BIC.",
      "La moyenne et la médiane des résidus.",
      "Seulement la somme des carrés des résidus."
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 3 · p. 61–62"
  },
  {
    "id": "compute-fit",
    "difficulty": 2,
    "question": "Si la droite ajustée vaut 2 + 3x, quelle est la valeur ajustée pour x = 4 ?",
    "answer": "14",
    "options": [
      "14",
      "9",
      "20"
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 1 · droite de régression"
  },
  {
    "id": "signed-residual",
    "difficulty": 2,
    "question": "Une valeur observée vaut 10 et la valeur ajustée 13. Quel est le résidu ?",
    "answer": "−3",
    "options": [
      "−3",
      "3",
      "23"
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 1 · p. 26"
  },
  {
    "id": "sse",
    "difficulty": 2,
    "question": "Pour des résidus −2, 1 et 3, quelle est la somme des carrés des résidus ?",
    "answer": "14",
    "options": [
      "14",
      "2",
      "6"
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 1 · p. 23–26"
  },
  {
    "id": "partial-effect",
    "difficulty": 2,
    "question": "Le modèle moyen est 2 + 3x − 4z. Si x augmente de 2 et z reste fixe, quelle variation prévoit le modèle ?",
    "answer": "+6",
    "options": [
      "+6",
      "−8",
      "+2"
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 2 · modèle additif"
  },
  {
    "id": "individual",
    "difficulty": 2,
    "question": "On veut encadrer la valeur d’une future observation pour un x₀ fixé. Quel intervalle choisir ?",
    "answer": "L’intervalle de prédiction.",
    "options": [
      "L’intervalle de prédiction.",
      "L’intervalle de confiance de la moyenne.",
      "L’intervalle de confiance de l’ordonnée à l’origine."
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 1 · p. 42–45"
  },
  {
    "id": "interaction-slope",
    "difficulty": 2,
    "question": "Dans le modèle 1 + 2x + 3z + 4xz, quelle est la pente en x pour z = 1 ?",
    "answer": "6",
    "options": [
      "6",
      "2",
      "9"
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 2 · p. 48, exercice adapté"
  },
  {
    "id": "aic-select",
    "difficulty": 2,
    "question": "Deux modèles ajustés aux mêmes données ont des AIC de 120 et 112. Quel modèle l’AIC préfère-t-il ?",
    "answer": "Celui à 112.",
    "options": [
      "Celui à 112.",
      "Celui à 120.",
      "Celui qui a le plus de coefficients."
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 3 · p. 61–62"
  },
  {
    "id": "extra-variation",
    "difficulty": 3,
    "question": "Pourquoi l’intervalle de prédiction est-il plus large que celui de la moyenne, à x₀ et niveau identiques ?",
    "answer": "Il inclut la variabilité propre à la future observation.",
    "options": [
      "Il inclut la variabilité propre à la future observation.",
      "Il ignore l’estimation de la moyenne.",
      "Il utilise deux fois plus de covariables."
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 2 · p. 41–42"
  },
  {
    "id": "fan",
    "difficulty": 3,
    "question": "Un graphique des résidus montre une dispersion croissante avec x. Quelle hypothèse faut-il examiner ?",
    "answer": "L’homoscédasticité.",
    "options": [
      "L’homoscédasticité.",
      "Le nombre de covariables.",
      "La présence d’une constante dans tous les cas."
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 1 · p. 47 et 57"
  },
  {
    "id": "r2-trap",
    "difficulty": 3,
    "question": "Pourquoi un R² d’entraînement plus élevé après ajout de variables ne garantit-il pas une meilleure prédiction ?",
    "answer": "Le modèle plus flexible peut mieux ajuster le bruit d’entraînement.",
    "options": [
      "Le modèle plus flexible peut mieux ajuster le bruit d’entraînement.",
      "Le R² d’entraînement mesure directement l’erreur future.",
      "Un nouveau prédicteur supprime toute variance résiduelle."
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 2 · p. 26–28"
  },
  {
    "id": "interaction-meaning",
    "difficulty": 3,
    "question": "Dans β₀ + β₁x + β₂z + β₃xz, que signifie un β₃ non nul ?",
    "answer": "L’effet modélisé de x sur la moyenne dépend de z.",
    "options": [
      "L’effet modélisé de x sur la moyenne dépend de z.",
      "La pente en x est toujours égale à β₁.",
      "La moyenne ne dépend plus de x."
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 2 · p. 48"
  },
  {
    "id": "ridge",
    "difficulty": 3,
    "question": "Que fait une régularisation ridge plus forte dans un modèle linéaire ?",
    "answer": "Elle pénalise davantage les grands coefficients.",
    "options": [
      "Elle pénalise davantage les grands coefficients.",
      "Elle impose un ajustement parfait aux données.",
      "Elle enlève la pénalité des moindres carrés."
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 3 · p. 29–30"
  },
  {
    "id": "aic-tradeoff",
    "difficulty": 3,
    "question": "Un modèle plus complexe améliore un peu la vraisemblance mais son AIC augmente. Pourquoi ?",
    "answer": "Le gain d’ajustement ne compense pas la pénalité de complexité.",
    "options": [
      "Le gain d’ajustement ne compense pas la pénalité de complexité.",
      "L’AIC récompense systématiquement l’ajout de variables.",
      "L’AIC est uniquement fonction de la taille de l’échantillon."
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 3 · p. 61–62"
  },
  {
    "id": "irreducible",
    "difficulty": 3,
    "question": "Avec beaucoup de données, pourquoi l’intervalle de prédiction peut-il garder une largeur non nulle ?",
    "answer": "L’incertitude sur une nouvelle observation subsiste même si la moyenne est bien estimée.",
    "options": [
      "L’incertitude sur une nouvelle observation subsiste même si la moyenne est bien estimée.",
      "L’erreur d’estimation de la moyenne ne peut jamais diminuer.",
      "La taille d’échantillon élargit toujours l’intervalle."
    ],
    "source": "Supports M1 · Modèle linéaire · Chapitre 2 · p. 41–42"
  }
];

const extraQuestions = {smsau23:linearModelQuiz, smsau26:sqlQuiz};
export const courses = [
  ...masterSubjects,
  ...newM2Courses.map(pack => ({...pack, cards:[...pack.cards, ...(semester3Cards[pack.id] ?? [])]})),
  {id:'m2-python',track:'data',title:'Programmation Python',source:'Python pour la science des données',cards:semester3Cards['m2-python']},
  {id:'m2-cs-intro',track:'data',title:'Informatique SD 1',source:'Science des données 1 – M2 DS',cards:semester3Cards['m2-cs-intro']},
  {id:'m2-llm-project', track:'data', title:'Mener un projet scientifique · LLM', source:'Large Language Models in Data Science · semaines 1 à 6',
    cards:[...llmModules.flatMap(module => module.cards.map(card => ({...card,id:module.id + '-' + card.id,source:module.title + ' · ' + module.source}))), ...m2Cards['m2-llm-project']]},
  ...m2Packs.map(pack => ({...pack, cards:[...pack.cards, ...(supplementalCards[pack.id] ?? m2Cards[pack.id] ?? []), ...(semester3Cards[pack.id] ?? [])]})),
  ...m1Packs.map(pack => ({...pack, cards:[...pack.cards, ...(extraQuestions[pack.id] ?? supplementalCards[pack.id] ?? [])]})),
  ...llmModules.map(module => ({...module, track:'data', subject:'LLM & Data Science'})),
];
