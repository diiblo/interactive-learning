# TP 04 — Simuler une saisie valide avec userEvent

**Chapitre :** 25 · **Difficulté :** Intermédiaire · **Durée indicative :** 35 à 53 minutes

## Situation

Une tâche doit être transmise au parent avec un titre nettoyé ; le formulaire doit être remis à zéro.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/25 - Tests Vitest et Testing Library/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/25 - Tests Vitest et Testing Library/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Crée un `vi.fn()` pour `onAdd`.
2. Saisis `  Vérifier la navigation  ` avec `user.type`.
3. Clique sur le bouton avec `await user.click`.
4. Vérifie l’appel à `onAdd` et la remise à zéro du champ.

## Critères de réussite

- [ ] Le callback reçoit une seule chaîne nettoyée.
- [ ] Le champ est vide après validation.
- [ ] Les actions `userEvent` sont attendues avec `await`.

## Indice (à lire après une première tentative)

La fonction de rappel peut être un spy : `const onAdd = vi.fn()`.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/25 - Tests Vitest et Testing Library/Corriges/Corrige 04 - Simuler une saisie valide avec userEvent|Ouvrir le corrigé du TP 04]]
