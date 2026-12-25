# TP 06 — Tester le parcours intégré du tableau

**Chapitre :** 25 · **Difficulté :** Défi · **Durée indicative :** 45 à 67 minutes

## Situation

Le responsable qualité veut vérifier une interaction complète, sans simuler manuellement chaque callback.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/25 - Tests Vitest et Testing Library/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/25 - Tests Vitest et Testing Library/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Monte `TaskBoard` avec React Testing Library.
2. Crée une tâche « Rendre le formulaire lisible ».
3. Recherche `lisible` ; la liste ne doit garder qu’un élément.
4. Coche la tâche puis vérifie son état.
5. Remets `localStorage` à zéro entre tests.

## Critères de réussite

- [ ] Création, recherche et état terminé passent ensemble.
- [ ] Pas de `setTimeout` arbitraire.
- [ ] Le test reste reproductible, quel que soit l’ordre d’exécution.

## Indice (à lire après une première tentative)

Laisse React orchestrer les composants ; utilise `within(screen.getByRole("list"))` pour inspecter uniquement la liste.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/25 - Tests Vitest et Testing Library/Corriges/Corrige 06 - Tester le parcours intégré du tableau|Ouvrir le corrigé du TP 06]]
