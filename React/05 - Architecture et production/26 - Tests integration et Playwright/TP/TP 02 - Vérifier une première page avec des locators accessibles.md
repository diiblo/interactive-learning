# TP 02 — Vérifier une première page avec des locators accessibles

**Chapitre :** 26 · **Difficulté :** Application · **Durée indicative :** 25 à 39 minutes

## Situation

Le premier test de fumée doit prouver que l’application démarre et offre les actions principales.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/26 - Tests integration et Playwright/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/26 - Tests integration et Playwright/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Ouvre la page `/`.
2. Cherche le titre `React Quality Lab` comme heading.
3. Vérifie la zone « Nouvelle tâche » et le bouton « Ajouter ».
4. Réécris le test sans sélecteur CSS ni ID interne.

## Critères de réussite

- [ ] Les trois contrôles sont visibles.
- [ ] Les sélecteurs utilisent les rôles et noms accessibles.
- [ ] Le test marche même si le style change.

## Indice (à lire après une première tentative)

`page.getByRole("heading", {name:...})` est un locator ; `await expect(locator).toBeVisible()` attend le rendu.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/26 - Tests integration et Playwright/Corriges/Corrige 02 - Vérifier une première page avec des locators accessibles|Ouvrir le corrigé du TP 02]]
