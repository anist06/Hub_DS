# Hub_DS

Adam ZEGGAI · Anis TALBI · Gildas adjahoussou · Mamadou NDIAGNE.

Hub_DS aide les étudiants du master Data Science à réviser par UE. Ils peuvent ouvrir des cartes, lancer un quiz avec correction et XP, ou poser une question et consulter la réponse sourcée dans le carnet.

## Démarrer

Avec Node.js 22 ou supérieur, lancer `node serve.mjs`, puis ouvrir http://127.0.0.1:4173. Aucune dépendance à installer. Lancer `node eval.mjs` pour reproduire les vérifications.

La progression est enregistrée dans le navigateur sur le poste courant. Les flashcards fonctionnent en auto-évaluation. La première réussite donne 10 XP par flashcard et 20 XP par question de quiz. Une répétition ne rapporte pas une seconde récompense. Les réussites décalent l'échéance de 1, 2, 4 puis 7 jours. Une erreur rend la notion immédiatement prioritaire.

## Kit et capitalisation

- **Knowledge** · Le catalogue, les cartes et leurs références dans `dist/knowledge.mjs`. Les notes LLM sont incluses dans le dépôt.
- **Skill** · `skills/revision-coach.md` décrit la sélection, la remédiation et la revue des nouvelles cartes.
- **Tools** · Le moteur sélectionne, corrige, planifie et comptabilise. Le contrôle auteur valide le format, la présence de la réponse de référence et l'unicité des options.
- **Capitalisation** · Les erreurs, échéances et récompenses occupent des enregistrements versionnés, liés aux identifiants stables de la matière et de la notion. Les propositions de quiz sont des brouillons revus à la main avant ajout au corpus.

Pour générer un brouillon, renseigner GEMINI_API_KEY et GEMINI_MODEL dans l'environnement, puis lancer `node author.mjs rag bm25`. Le générateur retrouve la fiche par identifiant et recherche au maximum trois extraits locaux de la même matière, puis transmet ce contexte avec le skill, contrôle le JSON et permet une correction après rejet. Deux tentatives au maximum. Seules les données pédagogiques de la fiche sont envoyées. Ajouter le brouillon au corpus après revue de la question, des sources et des distracteurs.

## Évaluation et démo

Sur le catalogue actuel, chaque notion est tour à tour posée comme erreur connue. Le script affiche les scores actualisés des deux stratégies. Ce test contrôle la règle de priorisation. Il ne mesure pas un gain d'apprentissage.

Le test auteur injecte un brouillon contenant deux options identiques. En un passage il est bloqué. La deuxième tentative reçoit le diagnostic et produit un brouillon acceptable pour revue. Ce scénario simulé n'utilise aucun appel API. Le comparatif Gemini ci-dessous conserve les réponses, les erreurs fournisseur, les temps et les tokens déclarés. Le moteur de révision est à règles et la recherche du carnet utilise BM25. Le classifieur de difficulté est un Naive Bayes local.

Déroulé et données du rendu dans la section Hackathon ci-dessous.

## Ajouter une UE au catalogue

Dans `dist/knowledge.mjs`, ajouter une matière avec un identifiant stable, une discipline, une référence de support et des cartes aux identifiants uniques. Conserver les identifiants publiés pour préserver l'XP et les échéances. Les nouvelles cartes hors LLM sont des exemples originaux de démonstration. Associer chaque fiche au support validé par l'équipe pédagogique avant diffusion.

## Visiter le master

Le catalogue affiche les UE du parcours Data Science 2026–2027 par semestre, avec leurs codes et les ECTS disponibles. Le panneau orientation couvre le stage, l’alternance, le doctorat et les débouchés. Voir [les sources et les supports manquants](docs/sources-master.md).

## Dépôt autonome

Le serveur, les données, le moteur de quiz, les notes et le générateur sont dans ce dépôt. Les références M1/M2 documentent la provenance des fiches. Le Hub utilise les cartes et notes embarquées. Les liens institutionnels documentent la maquette. La génération Gemini requiert une clé valide, un modèle configuré et Internet. Garder les clés hors Git.

Pour envoyer le projet vers un dépôt Git vide :

    git remote add origin URL_DU_DEPOT
    git push -u origin main

## Générer un quiz depuis le Hub

La banque locale fonctionne hors ligne. Pour activer la génération dans les quiz, créer un fichier local .env avec GEMINI_API_KEY et GEMINI_MODEL et démarrer avec :

    node --env-file=.env serve.mjs

Cocher « Générer des questions avec Gemini » dans la préparation du quiz. Ce mode propose les trois niveaux et jusqu'à sept questions pour chaque cours doté de fiches. En visite ciblée, une UE doit être liée à son propre support. Le serveur recherche les passages dans les fiches et notes embarquées du cours choisi, puis transmet le contexte à Gemini. Les options sont contrôlées et la réponse est ancrée à une fiche existante. Les questions générées sont identifiées comme telles dans le quiz et ne modifient pas la banque locale.

## Liens avec les TP LLM

| Semaine | Usage dans le Hub |
| --- | --- |
| 1 — Tokenisation | Le moteur BM25 tokenise les textes. Les appels Gemini remontent les tokens déclarés par le fournisseur lorsque disponibles. |
| 2 — Hugging Face | Fiches de révision disponibles. Aucune pipeline HF exécutée dans cette version. |
| 3 — Prompts et outils | Writer avec consignes, format JSON, validation locale du nombre, des choix et du rattachement à une fiche, puis feedback de correction. |
| 4 — Classification | Le coach classe la demande de révision en trois intentions avec un Naive Bayes entraîné sur de courts exemples annotés. Il peut s’abstenir. |
| 5 — RAG et agent | BM25 sur le corpus du cours, génération sourcée, appel indépendant de relecture et nouvelle recherche sur demande du relecteur. Budget de deux tentatives. |

Lancer node eval-llm.mjs pour reproduire les comparaisons hors ligne. Le jeu synthétique de classification est distinct de l'entraînement, mais petit. Le scénario de recherche est construit pour illustrer le rôle de la rareté des mots, et le scénario de boucle utilise des réponses simulées. Ces résultats ne mesurent pas la qualité réelle de Gemini.

Lancer node --env-file=.env eval-llm.mjs --gemini pour obtenir les sorties du comparatif réel avec un passage ou deux tentatives, les traces, le temps et les tokens disponibles. Relire les questions contre les fiches avant d'attribuer une note de qualité. Les budgets du fournisseur ne sont pas estimés ici. La recherche est lexicale et le corpus est constitué des fiches et notes locales.

## Carnet de questions

Dans le catalogue, une UE dotée de supports propose « Poser une question sur cette UE ». Chaque question ouvre une cellule de réponse Markdown et indique ses sources. Le serveur recherche par BM25 dans les passages de cours et de TD, référencés par document et page dans course-notes.mjs. Le carnet et le générateur de quiz utilisent des corpus distincts. Avec Gemini, une rédaction et une relecture distinctes permettent une révision ou une seconde recherche. Sans Gemini, le carnet présente les extraits trouvés. Le carnet reste dans la page et ne stocke pas les conversations.

## Hackathon · résultats et présentation

Le carnet a été comparé à un appel au même Gemini sans recherche sur trois questions préparées avant l’essai. Le critère est une réponse correcte avec source sur les deux questions de cours, et une abstention sur la demande d’un seuil absent. La baseline reçoit le titre de l’UE et la question. Les erreurs HTTP 503 sont conservées. Chaque appel peut être retenté une fois sur 429 ou 503. Le temps couvre recherche, appels, relances et relecture. Le coût facturé est indisponible.

| Cas | Baseline sans recherche | Carnet avec recherche et relecture |
| --- | --- | --- |
| Lasso et pénalité L1 | HTTP 503, 4,12 s, tokens indisponibles | Réponse correcte et sourcée, 6,56 s, 1 761 tokens entrée / 126 sortie |
| Comparaison de simulations appariées | HTTP 503, 6,15 s, tokens indisponibles | Bonne unité : une matinée par réplication appariée, source séance 3, 8,88 s, 677 / 114 tokens déclarés pour les appels réussis |
| Seuil de solveur absent | Abstention, 1,91 s, 75 / 45 tokens déclarés pour l’appel réussi | Abstention après recherche vide, 1 ms et aucun appel API |

Les deux échecs de la baseline dans cet essai empêchent de conclure à un gain de justesse sur les questions répondables. Un deuxième essai avec l’alias gemini-flash-lite-latest nuance le résultat : la baseline donne Lasso/L1 sans référence, le carnet échoue sur ce cas avec un HTTP 503, et le carnet répond à la question sur la simulation avec sa source alors que la baseline s’abstient. Les deux modes s’abstiennent sur le seuil absent. Trois questions ne permettent aucune estimation de performance globale.

- [Résultats Gemini et traces réelles](reports/evaluation-gemini.json) et [essai avec Flash Lite Latest](reports/evaluation-flash-lite-latest.json).
- [Rejet puis révision d’un quiz à options dupliquées](reports/trace-revision.json). Cas contrôlé avec sorties du modèle simulées, distinct des résultats Gemini.
- Rejouer le comparatif avec `node --env-file=.env eval-hackathon.mjs`. Rejouer les tests locaux avec `node eval.mjs` et `node eval-llm.mjs`.

### Déroulé de présentation · 6 minutes

1. **0:00–0:45 — Besoin.** Présenter un étudiant qui doit réviser plusieurs UE avec des supports dispersés. Montrer le catalogue puis une fiche.
2. **0:45–2:00 — Produit.** Dans Modèle linéaire, poser « Quelle méthode peut annuler exactement certains coefficients en régression pénalisée ? ». Afficher la réponse lasso, sa source et la trace. Si Gemini est indisponible, annoncer le mode local et ouvrir le résultat Gemini enregistré pour expliquer la relecture.
3. **2:00–3:10 — Agent.** Expliquer la chaîne question → BM25 → rédaction Gemini → contrôle des citations → relecture → correction, nouvelle recherche ou arrêt. Montrer le rejet des options répétées et la révision dans la trace contrôlée. Nommer son caractère simulé.
4. **3:10–4:30 — Évaluation.** Montrer le tableau. Distinguer les réponses vérifiées, les indisponibilités fournisseur, le temps et les tokens disponibles. Montrer l’arrêt sans appel quand le corpus ne contient pas la réponse.
5. **4:30–5:30 — Révision.** Ouvrir un quiz de la même UE, montrer le retour vers la flashcard et la mise à jour de la progression.
6. **5:30–6:00 — Limites.** Corpus de passages partiel, classifieur entraîné sur très peu d’exemples, recherche lexicale et aucun gain d’apprentissage mesuré. Indiquer comment reproduire la démo depuis le dépôt.

### Rendu

Identifier tous les membres dans le README. Les consignes demandent la version de présentation commitée avant **16 h le 4 décembre 2026** et un envoi avant **17 h** à `sebastian.muller@univ-amu.fr`. Fournir un lien de dépôt accessible avec le hash complet, ou une archive de ce commit. Le serveur local est suffisant pour la démo. Le fichier .env ne fait pas partie du rendu.
