# TP 02 — Filtrer les tâches sans modifier les données

**Chapitre :** 25 · **Difficulté :** Application · **Durée indicative :** 25 à 39 minutes

## Situation

Les recherches ne doivent ni modifier le tableau d’origine ni être sensibles aux majuscules.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/25 - Tests Vitest et Testing Library/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/25 - Tests Vitest et Testing Library/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Écris trois tâches, dont les titres « Tester React » et « Tester clavier ».
2. Teste la recherche `  TESTER  ` : elle doit trouver les deux.
3. Vérifie que l’ordre et les trois titres du tableau initial restent inchangés.
4. Teste la recherche absente : elle doit retourner `[]`.

## Critères de réussite

- [ ] Casse et espaces ignorés.
- [ ] Tableau source non muté.
- [ ] Aucun résultat renvoie une liste vide.

## Indice (à lire après une première tentative)

Inspecte `filterTasks` et sa normalisation avec `trim()` et `toLocaleLowerCase`.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/25 - Tests Vitest et Testing Library/Corriges/Corrige 02 - Filtrer les tâches sans modifier les données|Ouvrir le corrigé du TP 02]]
