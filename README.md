# Hub_DS

Anis TALBI · Gildas ADJAHOSSOU · Mamadou NDIAGNE · quatrième nom à renseigner.

Le hub couvre trois disciplines du master : Mathématiques, Statistiques et Data science. Les cinq modules LLM restent accessibles en Data science. Les erreurs remontent en tête de la prochaine session. Le quiz propose une remédiation ciblée et l'XP valorise les réussites par matière.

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

Le test auteur injecte un brouillon contenant deux options identiques. En un passage il est bloqué. La deuxième tentative reçoit le diagnostic et produit un brouillon acceptable pour revue. Ce scénario simulé n'utilise aucun appel API. Le mode Gemini demande un essai réel et une mesure de temps, qualité et coût avant le rendu final. La recherche est lexicale et le moteur de révision repose sur des règles. Les embeddings, la recherche sémantique et l'entraînement d'un classifieur restent à intégrer si leur apport peut être mesuré.

Démo de six minutes : choisir RAG, rater BM25, ouvrir la carte de remédiation, relancer une session et vérifier la priorité. Réussir un quiz dans un autre cours pour montrer l'XP distincte. Terminer avec les résultats reproductibles et la trace auteur.

## Ajouter une UE au catalogue

Dans `dist/knowledge.mjs`, ajouter une matière avec un identifiant stable, une discipline, une référence de support et des cartes aux identifiants uniques. Conserver les identifiants publiés pour préserver l'XP et les échéances. Les nouvelles cartes hors LLM sont des exemples originaux de démonstration. Associer chaque fiche au support validé par l'équipe pédagogique avant diffusion.

## Visiter le master

La visite libre conserve les révisions par domaine. La visite ciblée affiche les UE du parcours Data Science 2026–2027 par semestre, avec leurs codes et les ECTS disponibles. Le panneau orientation couvre le stage, l’alternance, le doctorat et les débouchés. Voir [les sources et les supports manquants](docs/sources-master.md).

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

Dans Visite ciblée, une UE dotée de supports propose « Poser une question sur cette UE ». Chaque question ouvre une cellule de réponse Markdown et indique ses sources. Le serveur recherche par BM25 dans les passages de cours et de TD, référencés par document et page dans course-notes.mjs. Le carnet et le générateur de quiz utilisent des corpus distincts. Avec Gemini, une rédaction et une relecture distinctes permettent une révision ou une seconde recherche. Sans Gemini, le carnet présente les extraits trouvés. Le carnet reste dans la page et ne stocke pas les conversations.
