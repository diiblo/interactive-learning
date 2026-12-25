# KanbanJS — Étapes de réalisation

## Phase 1 — Domaine (avant l'UI)

Créer `src/board.mjs` avec `createTask`, `addTask`, `moveTask`, `removeTask` et `selectTasks`. Écrire les tests pour une tâche valide, un doublon, un statut interdit et une suppression. Ne touche pas encore au DOM.

## Phase 2 — Persistance

Créer un adaptateur `src/storage.mjs` avec `load` / `save`, gérer les JSON invalides et les éventuelles erreurs du stockage navigateur. Tester avec un faux stockage.

## Phase 3 — Interface

Créer trois colonnes, un formulaire et un moteur de rendu à partir de l'état. Utiliser `document.createElement` et `textContent` pour le titre des tâches.

## Phase 4 — Interactions

Ajouter un déplacement par menu `select` pour chaque carte, puis le drag-and-drop natif HTML5. Cette seconde méthode doit rester **optionnelle** pour les personnes au clavier.

## Phase 5 — Recherche et indicateurs

Afficher les tâches filtrées et compter les tâches réellement présentes par statut (indépendamment de la recherche).

## Phase 6 — Recette

Exécuter `node --test`, vérifier les 12 scénarios de la recette et effectuer une passe clavier avec Tab/Entrée. Contrôler que les données reviennent après un rechargement.

## Livrables

Source complète, fichier README, tests et captures d'écran facultatives. Ne consulte le dossier `Solution/` qu'après les premières phases.
