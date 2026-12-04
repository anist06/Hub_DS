// Passages de cours reformulés et référencés, distincts des QCM.
export const semester3Notes = {
  "m2-python": [
    {
      "id": "s3-notes-dataframe",
      "aliases": [
        "dataframe",
        "series",
        "pandas"
      ],
      "source": "Python-DS-Cours-3-Pandas.pdf, p. 3 et 6",
      "text": "Un DataFrame organise des données tabulaires en lignes et colonnes. Chaque nom de colonne est associé à une Series.",
      "markdown": "### DataFrame\n\nUn DataFrame organise des données tabulaires en lignes et colonnes. Chaque nom de colonne est associé à une Series."
    },
    {
      "id": "s3-notes-get-api",
      "aliases": [
        "api rest",
        "requête get",
        "endpoint"
      ],
      "source": "Python-DS-Cours-4-API.pdf, p. 8–12",
      "text": "Un endpoint identifie une ressource ou une opération du service. Le cours envoie les paramètres de recherche à l’API d’adresses par une requête HTTP GET avec requests.get et son argument params.",
      "markdown": "### Appel GET à une API REST\n\nUn endpoint identifie une ressource ou une opération du service. Le cours envoie les paramètres de recherche à l’API d’adresses par une requête HTTP GET avec requests.get et son argument params."
    },
    {
      "id": "s3-notes-docker",
      "aliases": [
        "docker",
        "conteneur",
        "dockerfile"
      ],
      "source": "Python-DS-Cours-5-Docker.pdf, p. 3–4",
      "text": "Un conteneur isole l’application avec ses dépendances et sa configuration. Le cours distingue cette portabilité de la gestion d’un environnement de bibliothèques Python.",
      "markdown": "### Portabilité avec Docker\n\nUn conteneur isole l’application avec ses dépendances et sa configuration. Le cours distingue cette portabilité de la gestion d’un environnement de bibliothèques Python."
    },
    {
      "id": "s3-notes-rag-python",
      "aliases": [
        "rag",
        "telcox"
      ],
      "source": "Python-DS-Cours-6-RAG.pdf, p. 3–4",
      "text": "L’exemple TelcoX montre qu’un LLM seul ne connaît pas forcément les conditions propres à un forfait. Le système doit récupérer les règles applicables avant de répondre sur le tarif.",
      "markdown": "### RAG dans le cas TelcoX\n\nL’exemple TelcoX montre qu’un LLM seul ne connaît pas forcément les conditions propres à un forfait. Le système doit récupérer les règles applicables avant de répondre sur le tarif."
    }
  ],
  "m2-cs-intro": [
    {
      "id": "s3-notes-ml-frames",
      "aliases": [
        "apprentissage supervisé",
        "non supervisé"
      ],
      "source": "Science des données 1 – M2 DS.pdf, p. 10–11",
      "text": "Le support distingue plusieurs cadres d’apprentissage. En supervisé, on dispose de cibles pour entraîner un modèle à prédire la réponse. En non supervisé, on exploite une structure dans les données sans cibles de ce type.",
      "markdown": "### Cadres d’apprentissage\n\nLe support distingue plusieurs cadres d’apprentissage. En supervisé, on dispose de cibles pour entraîner un modèle à prédire la réponse. En non supervisé, on exploite une structure dans les données sans cibles de ce type."
    },
    {
      "id": "s3-notes-supervised-pipeline",
      "aliases": [
        "pipeline",
        "apprentissage automatique"
      ],
      "source": "Science des données 1 – M2 DS.pdf, p. 11",
      "text": "Le pipeline d’apprentissage supervisé relie les entrées, la cible et l’ajustement d’un modèle. Le modèle appris est ensuite utilisé pour produire une prédiction sur une nouvelle entrée.",
      "markdown": "### Pipeline supervisé\n\nLe pipeline d’apprentissage supervisé relie les entrées, la cible et l’ajustement d’un modèle. Le modèle appris est ensuite utilisé pour produire une prédiction sur une nouvelle entrée."
    },
    {
      "id": "s3-notes-learning-target",
      "aliases": [
        "cible",
        "étiquettes"
      ],
      "source": "Science des données 1 – M2 DS.pdf, p. 10–11",
      "text": "Le choix entre apprentissage supervisé et non supervisé dépend de la tâche et de la disponibilité de réponses de référence.",
      "markdown": "### Choisir le cadre selon les données\n\nLe choix entre apprentissage supervisé et non supervisé dépend de la tâche et de la disponibilité de réponses de référence."
    }
  ],
  "m2-ddpm": [
    {
      "id": "s3-notes-vae-elbo",
      "aliases": [
        "vae",
        "elbo",
        "autoencodeur variationnel"
      ],
      "source": "cours_vae_diapos.pdf, p. 6–8",
      "text": "L’ELBO est une borne inférieure de la log-vraisemblance. Sa décomposition associe un terme de reconstruction et une pénalité KL entre l’approximation du posterior latent et la loi a priori.",
      "markdown": "### ELBO d’un autoencodeur variationnel\n\nL’ELBO est une borne inférieure de la log-vraisemblance. Sa décomposition associe un terme de reconstruction et une pénalité KL entre l’approximation du posterior latent et la loi a priori."
    },
    {
      "id": "s3-notes-vae-kl",
      "aliases": [
        "kl",
        "divergence kl"
      ],
      "source": "cours_vae_diapos.pdf, p. 7–8",
      "text": "La pénalité KL encourage la distribution latente approximative à rester proche du prior. L’objectif complet tient aussi compte de la reconstruction.",
      "markdown": "### Rôle de la pénalité KL\n\nLa pénalité KL encourage la distribution latente approximative à rester proche du prior. L’objectif complet tient aussi compte de la reconstruction."
    }
  ],
  "m2-svm": [
    {
      "id": "s3-notes-subgradient-norm",
      "aliases": [
        "sous différentiel",
        "sous gradient"
      ],
      "source": "M2DS_MathSD2_td2.pdf, p. 1 · exercice 1",
      "text": "Un sous-gradient de f en x est un vecteur qui fournit une borne affine inférieure à f à partir de x. Le TD étudie le sous-différentiel d’une norme en zéro et applique le résultat à la norme L1.",
      "markdown": "### Sous-différentiel d’une norme\n\nUn sous-gradient de f en x est un vecteur qui fournit une borne affine inférieure à f à partir de x. Le TD étudie le sous-différentiel d’une norme en zéro et applique le résultat à la norme L1."
    }
  ],
  "m2-decisions": [
    {
      "id": "s3-notes-boosting-residual",
      "aliases": [
        "boosting",
        "gradient boosting",
        "pseudo résidu"
      ],
      "source": "06_boosting_handout.pdf, p. 1–3",
      "text": "Le gradient boosting ajoute un modèle qui approxime le gradient négatif de la perte courante. Avec la perte quadratique, les pseudo-résidus coïncident, à la convention de facteur près, avec les résidus usuels.",
      "markdown": "### Pseudo-résidus du boosting\n\nLe gradient boosting ajoute un modèle qui approxime le gradient négatif de la perte courante. Avec la perte quadratique, les pseudo-résidus coïncident, à la convention de facteur près, avec les résidus usuels."
    },
    {
      "id": "s3-notes-calibration",
      "aliases": [
        "calibration",
        "discrimination"
      ],
      "source": "07_calibration_conformal_handout.pdf, p. 2–4",
      "text": "La calibration vérifie l’accord entre les probabilités prévues et les fréquences observées. La discrimination concerne le classement des exemples. Un bon classement n’implique pas que les probabilités numériques soient bien calibrées.",
      "markdown": "### Calibration et discrimination\n\nLa calibration vérifie l’accord entre les probabilités prévues et les fréquences observées. La discrimination concerne le classement des exemples. Un bon classement n’implique pas que les probabilités numériques soient bien calibrées."
    }
  ],
  "m2-missing": [
    {
      "id": "s3-notes-em-steps",
      "aliases": [
        "em",
        "expectation maximization",
        "etape e",
        "etape m"
      ],
      "source": "Statistique 2 · CM3.pdf, p. 10",
      "text": "EM alterne une étape E, qui calcule une espérance conditionnelle de la log-vraisemblance complète sous les paramètres courants, et une étape M, qui maximise le critère obtenu.",
      "markdown": "### Algorithme EM\n\nEM alterne une étape E, qui calcule une espérance conditionnelle de la log-vraisemblance complète sous les paramètres courants, et une étape M, qui maximise le critère obtenu."
    },
    {
      "id": "s3-notes-mcem",
      "aliases": [
        "monte carlo em",
        "mcem",
        "em stochastique"
      ],
      "source": "Statistique 2 · CM4.pdf, p. 3",
      "text": "Lorsque l’espérance de l’étape E est difficile à calculer, le cours présente une approximation par moyenne de tirages Monte-Carlo. Le nombre de tirages influe sur l’erreur d’approximation.",
      "markdown": "### Approximation Monte-Carlo dans EM\n\nLorsque l’espérance de l’étape E est difficile à calculer, le cours présente une approximation par moyenne de tirages Monte-Carlo. Le nombre de tirages influe sur l’erreur d’approximation."
    }
  ],
  "m2-journal": [
    {
      "id": "s3-notes-prediction-inference",
      "aliases": [
        "prediction et inference",
        "prédiction",
        "inférence"
      ],
      "source": "prediction_vs_inference.pdf, p. 2 et 5",
      "text": "Le Journal Club distingue la qualité de prédiction sur de nouvelles observations et la compréhension des mécanismes ou paramètres. Un modèle utile à la prédiction ne fournit pas automatiquement une interprétation causale.",
      "markdown": "### Prédiction et inférence\n\nLe Journal Club distingue la qualité de prédiction sur de nouvelles observations et la compréhension des mécanismes ou paramètres. Un modèle utile à la prédiction ne fournit pas automatiquement une interprétation causale."
    },
    {
      "id": "s3-notes-predict-causal",
      "aliases": [
        "causalité",
        "qualité prédictive"
      ],
      "source": "prediction_vs_inference.pdf, p. 2 et 5 · exercice adapté",
      "text": "L’article présente la prédiction et l’inférence comme deux objectifs différents. Une mesure de risque prédictif évalue les prévisions. Une conclusion causale exige un cadre d’inférence adapté.",
      "markdown": "### Limite de l’interprétation causale\n\nL’article présente la prédiction et l’inférence comme deux objectifs différents. Une mesure de risque prédictif évalue les prévisions. Une conclusion causale exige un cadre d’inférence adapté."
    }
  ]
};
