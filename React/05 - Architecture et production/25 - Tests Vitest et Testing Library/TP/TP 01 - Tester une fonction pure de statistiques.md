# TP 01 — Tester une fonction pure de statistiques

**Chapitre :** 25 · **Difficulté :** Application · **Durée indicative :** 20 à 32 minutes

## Situation

Un tableau de bord affiche le nombre total de tâches et celles terminées. Une erreur de compteur pourrait passer inaperçue.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/25 - Tests Vitest et Testing Library/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/25 - Tests Vitest et Testing Library/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Ouvre `src/domain/tasks.ts` et repère `getTaskStats`.
2. Écris `src/domain/tasks.test.ts` avec un tableau de trois tâches : une terminée, deux à faire.
3. Teste la réponse `{total:3,done:1}`, puis le tableau vide.
4. Assure-toi que les tests n’ont besoin ni du DOM ni d’un navigateur.

## Critères de réussite

- [ ] Deux cas réussis, dont la liste vide.
- [ ] Les données d’entrée sont explicites et indépendantes.
- [ ] `npm test` ne contient aucun échec.

## Indice (à lire après une première tentative)

Utilise `it`, `expect` et `toEqual`. La fonction n’a pas besoin d’être mockée.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/25 - Tests Vitest et Testing Library/Corriges/Corrige 01 - Tester une fonction pure de statistiques|Ouvrir le corrigé du TP 01]]
