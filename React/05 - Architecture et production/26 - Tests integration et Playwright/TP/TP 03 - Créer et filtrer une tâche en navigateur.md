# TP 03 — Créer et filtrer une tâche en navigateur

**Chapitre :** 26 · **Difficulté :** Intermédiaire · **Durée indicative :** 30 à 46 minutes

## Situation

Un utilisateur doit pouvoir créer puis retrouver une tâche dans la liste.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/26 - Tests integration et Playwright/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/26 - Tests integration et Playwright/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Réinitialise les données au début du test.
2. Remplis « Nouvelle tâche » avec « Réviser Playwright ».
3. Valide, puis utilise le champ « Rechercher une tâche » avec `Playwright`.
4. Vérifie que la tâche est visible, puis coche-la.

## Critères de réussite

- [ ] La tâche saisie existe.
- [ ] La recherche isole la bonne ligne.
- [ ] La checkbox devient cochée.

## Indice (à lire après une première tentative)

Utilise `fill()` et `check()` plutôt que `click()` si l’intention est de fixer un état.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/26 - Tests integration et Playwright/Corriges/Corrige 03 - Créer et filtrer une tâche en navigateur|Ouvrir le corrigé du TP 03]]
