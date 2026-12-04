export const courses = [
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