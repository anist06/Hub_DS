// Exercices de révision adaptés des supports M2 S3.
export const semester3Cards = {
  "m2-python": [
    {
      "id": "s3-dataframe",
      "difficulty": 1,
      "question": "Que renvoie la sélection d’une colonne par son nom dans un DataFrame Pandas ?",
      "answer": "Une Series.",
      "options": [
        "Une Series.",
        "Toujours une liste Python.",
        "Une requête HTTP."
      ],
      "source": "Python-DS-Cours-3-Pandas.pdf, p. 3 et 6"
    },
    {
      "id": "s3-get-api",
      "difficulty": 2,
      "question": "Pour rechercher une adresse, où transmettre q et limit avec requests.get ?",
      "answer": "Dans l’argument params.",
      "options": [
        "Dans l’argument params.",
        "Dans le nom de la méthode HTTP.",
        "Dans un fichier Dockerfile."
      ],
      "source": "Python-DS-Cours-4-API.pdf, p. 8–12"
    },
    {
      "id": "s3-docker",
      "difficulty": 3,
      "question": "Une API marche sur une machine mais il manque des dépendances système ailleurs. Quel outil du cours empaquette l’application et ces dépendances ?",
      "answer": "Docker.",
      "options": [
        "Docker.",
        "Une colonne Pandas.",
        "Un paramètre de requête HTTP."
      ],
      "source": "Python-DS-Cours-5-Docker.pdf, p. 3–4"
    },
    {
      "id": "s3-rag-python",
      "difficulty": 2,
      "question": "Le tarif dépend du forfait et du pays visité. Quelle information récupérer avant de répondre ?",
      "answer": "Les règles du forfait pour la zone concernée.",
      "options": [
        "Les règles du forfait pour la zone concernée.",
        "Une moyenne de tous les forfaits.",
        "Seulement le dernier message généré."
      ],
      "source": "Python-DS-Cours-6-RAG.pdf, p. 3–4"
    }
  ],
  "m2-cs-intro": [
    {
      "id": "s3-ml-frames",
      "difficulty": 1,
      "question": "Quel cadre utilise des exemples avec une réponse connue ?",
      "answer": "L’apprentissage supervisé.",
      "options": [
        "L’apprentissage supervisé.",
        "Le regroupement non supervisé.",
        "La réduction de dimension non supervisée."
      ],
      "source": "Science des données 1 – M2 DS.pdf, p. 10–11"
    },
    {
      "id": "s3-supervised-pipeline",
      "difficulty": 2,
      "question": "Dans un problème de prédiction du prix d’un logement, que représente le prix observé pour les exemples d’entraînement ?",
      "answer": "La cible supervisée.",
      "options": [
        "La cible supervisée.",
        "Un indice de la ligne.",
        "Une classe non observée."
      ],
      "source": "Science des données 1 – M2 DS.pdf, p. 11"
    },
    {
      "id": "s3-learning-target",
      "difficulty": 3,
      "question": "On veut prédire des catégories précises mais aucune étiquette de référence n’est disponible. Que permet un regroupement ?",
      "answer": "Explorer des groupes, sans établir qu’ils correspondent aux catégories voulues.",
      "options": [
        "Explorer des groupes, sans établir qu’ils correspondent aux catégories voulues.",
        "Évaluer directement l’exactitude des catégories prédites.",
        "Créer automatiquement la vérité terrain des catégories."
      ],
      "source": "Science des données 1 – M2 DS.pdf, p. 10–11"
    }
  ],
  "m2-ddpm": [
    {
      "id": "s3-vae-elbo",
      "difficulty": 1,
      "question": "Quels termes interviennent dans l’ELBO du VAE ?",
      "answer": "Un terme de reconstruction et une pénalité KL.",
      "options": [
        "Un terme de reconstruction et une pénalité KL.",
        "Une précision et un rappel.",
        "Le nombre de plis et une moyenne empirique."
      ],
      "source": "cours_vae_diapos.pdf, p. 6–8"
    },
    {
      "id": "s3-vae-kl",
      "difficulty": 3,
      "question": "Pourquoi une bonne reconstruction ne garantit-elle pas à elle seule une bonne ELBO ?",
      "answer": "L’écart entre distribution latente et prior intervient également.",
      "options": [
        "L’écart entre distribution latente et prior intervient également.",
        "L’ELBO ignore la reconstruction dans tous les cas.",
        "L’ELBO mesure uniquement l’accuracy."
      ],
      "source": "cours_vae_diapos.pdf, p. 7–8"
    }
  ],
  "m2-svm": [
    {
      "id": "s3-subgradient-norm",
      "difficulty": 2,
      "question": "En zéro, le vecteur nul est-il un sous-gradient de la norme L1 ?",
      "answer": "Oui, la norme L1 est partout supérieure ou égale à zéro.",
      "options": [
        "Oui, la norme L1 est partout supérieure ou égale à zéro.",
        "Non, la norme L1 n’a jamais de sous-gradient.",
        "Seulement si le vecteur à mesurer est négatif."
      ],
      "source": "M2DS_MathSD2_td2.pdf, p. 1 · exercice 1"
    }
  ],
  "m2-decisions": [
    {
      "id": "s3-boosting-residual",
      "difficulty": 2,
      "question": "En régression quadratique, quelle cible le nouvel arbre approxime-t-il à une étape du boosting ?",
      "answer": "Les résidus laissés par le modèle courant.",
      "options": [
        "Les résidus laissés par le modèle courant.",
        "La réponse initiale sans tenir compte de la prédiction courante.",
        "Les identifiants des feuilles précédentes."
      ],
      "source": "06_boosting_handout.pdf, p. 1–3"
    },
    {
      "id": "s3-calibration",
      "difficulty": 3,
      "question": "Un modèle classe bien les exemples, mais parmi ceux à 80 % de risque seuls 50 % ont l’événement. Quel problème cela suggère-t-il ?",
      "answer": "Un problème de calibration.",
      "options": [
        "Un problème de calibration.",
        "La preuve que tous les classements sont faux.",
        "Un changement du nombre de classes."
      ],
      "source": "07_calibration_conformal_handout.pdf, p. 2–4"
    }
  ],
  "m2-missing": [
    {
      "id": "s3-em-steps",
      "difficulty": 1,
      "question": "Quelle opération correspond à l’étape E ?",
      "answer": "Calculer une espérance conditionnelle sous les paramètres courants.",
      "options": [
        "Calculer une espérance conditionnelle sous les paramètres courants.",
        "Maximiser la log-vraisemblance complète observée.",
        "Calculer une accuracy de classification."
      ],
      "source": "Statistique 2 · CM3.pdf, p. 10"
    },
    {
      "id": "s3-mcem",
      "difficulty": 3,
      "question": "Pourquoi augmenter le nombre de tirages à l’étape E peut-il aider ?",
      "answer": "La moyenne simulée peut mieux approximer l’espérance conditionnelle.",
      "options": [
        "La moyenne simulée peut mieux approximer l’espérance conditionnelle.",
        "Cela transforme toujours le problème en régression linéaire.",
        "Cela élimine les données manquantes du modèle."
      ],
      "source": "Statistique 2 · CM4.pdf, p. 3"
    }
  ],
  "m2-journal": [
    {
      "id": "s3-prediction-inference",
      "difficulty": 2,
      "question": "Une équipe veut prévoir la demande sur de nouvelles observations. Quel objectif évaluer en priorité ?",
      "answer": "La qualité prédictive hors échantillon.",
      "options": [
        "La qualité prédictive hors échantillon.",
        "La taille de chaque coefficient indépendamment de la prévision.",
        "L’interprétation causale de chaque variable sans hypothèse."
      ],
      "source": "prediction_vs_inference.pdf, p. 2 et 5"
    },
    {
      "id": "s3-predict-causal",
      "difficulty": 3,
      "question": "Un modèle prévoit bien les ventes. Peut-on déduire du seul score que modifier une variable causera une hausse des ventes ?",
      "answer": "Non, le score mesure la qualité de prévision, pas l’effet d’une intervention.",
      "options": [
        "Non, le score mesure la qualité de prévision, pas l’effet d’une intervention.",
        "Oui, si le score est supérieur à 80 %.",
        "Oui, si le modèle contient beaucoup de variables."
      ],
      "source": "prediction_vs_inference.pdf, p. 2 et 5 · exercice adapté"
    }
  ]
};
