# TP 06 — Isoler les tests et diagnostiquer une régression

**Chapitre :** 26 · **Difficulté :** Défi · **Durée indicative :** 45 à 67 minutes

## Situation

Une suite E2E doit être reproductible même si les tests s’exécutent en parallèle ou dans un autre ordre.

## Prérequis et fichiers

- Lire [[05 - Architecture et production/26 - Tests integration et Playwright/01 - Cours|le cours]] et suivre la [[05 - Architecture et production/26 - Tests integration et Playwright/02 - Demonstration|démonstration]].
- Partir de sa propre copie de `Ressources/Code/ReactLab-Lot09` et exécuter `npm install`.
- Le code final de référence fourni dans le dossier sert à **comparer après le TP**, pas à être recopié avant.

## Travail demandé

1. Ajoute `beforeEach` pour réinitialiser le laboratoire avant chaque test.
2. Écris un scénario qui ajoute une tâche puis un autre qui vérifie le nombre initial.
3. Active la capture sur échec et la trace au premier retry.
4. Teste en mode headless, puis en mode visible et explique la différence.

## Critères de réussite

- [ ] Les tests passent individuellement et ensemble.
- [ ] Les données d’un test ne contaminent pas l’autre.
- [ ] Un échec produit des éléments diagnostiques.

## Indice (à lire après une première tentative)

Par défaut, Playwright crée des contextes isolés. Le bouton « Réinitialiser » rend l’état explicitement reproductible.

## Vérification

Lance la commande pertinente (`npm test`, `npm run e2e` ou `npm run build`). Note le résultat et vérifie le comportement attendu.

## Corrigé

[[05 - Architecture et production/26 - Tests integration et Playwright/Corriges/Corrige 06 - Isoler les tests et diagnostiquer une régression|Ouvrir le corrigé du TP 06]]
