# Notes de révision LLM

## Tokenisation
<!-- module: tokens -->
Les sous-mots permettent de représenter les mots rares à partir d’unités partagées. La fenêtre de contexte impose une limite en tokens.

## Hugging Face
<!-- module: hf -->
Une pipeline regroupe le prétraitement, l’inférence et le post-traitement. Le padding met les séquences du lot à une longueur commune.

## Prompts et outils
<!-- module: tools -->
Valider une sortie structurée revient notamment à vérifier ses champs et leurs types. Après une erreur, une boucle d’agent exploite le retour de l’outil pour réviser ou atteindre sa condition d’arrêt.

## Classification
<!-- module: classification -->
Le rappel d’une classe mesure la fraction de ses exemples réels détectés. Un jeu de test indépendant sert à estimer la performance hors entraînement.

## RAG et recherche
<!-- module: rag -->
La génération augmentée par recherche retrouve des passages pertinents et les ajoute au contexte du modèle. La recherche lexicale utilise les mots de la requête et du corpus. BM25 pondère la rareté des termes, leur fréquence et la longueur du document.
