# TP 04 — Tester la persistance après actualisation

**Chapitre :** 26 · **Difficulté :** Intermédiaire · **Durée indicative :** 35 à 53 minutes

## Situation

Un défaut de stockage ne doit pas faire disparaître les tâches après un rafraîchissement.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/26 - Tests integration et Playwright/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/26 - Tests integration et Playwright/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Ajoute « Conserver mon exercice ».
2. Attends que le texte soit visible.
3. Exécute `page.reload()`.
4. Vérifie que la tâche est toujours présente et que la liste n’a pas été réinitialisée.

## Critères de réussite

- [ ] La tâche survit au rechargement.
- [ ] Le test ne dépend pas d’un autre scénario.
- [ ] Le test échoue si `localStorage` est désactivé dans l’application.

## Indice (à lire après une première tentative)

Dans ce laboratoire, l’effet sauvegarde `tasks` en `localStorage`. TeamSpace, lui, doit tester la persistance serveur.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/26 - Tests integration et Playwright/Corriges/Corrige 04 - Tester la persistance après actualisation|Ouvrir le corrigé du TP 04]]
