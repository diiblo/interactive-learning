# TP 24-03 — Écrire une fonction unitaire testable

**Niveau :** Application · **Durée indicative :** 20–35 min

## Objectif et consigne

Écris `calculateProgress(tasks)` qui retourne un pourcentage entier de tâches `done`, avec `0` si la liste est vide. La fonction doit être pure ; les tests s’écrivent avec `node:test`.

## Fichier à compléter

`CH24-TP03-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

## Méthode de travail

1. Reformule le résultat attendu avec tes propres mots.
2. Écris un premier cas de test, puis l'implémentation.
3. Ajoute un cas limite et vérifie que la fonction ne modifie pas ses entrées lorsqu'elle ne doit pas le faire.
4. Lance le script et explique le résultat ; n'ouvre le corrigé qu'après ton essai.

## Critères de réussite

- [ ] La fonction répond à tous les cas décrits.
- [ ] Une entrée limite ou invalide est traitée selon le contrat.
- [ ] Le code est lisible, sans dépendance inutile au DOM.
- [ ] Je peux expliquer le choix de la structure ou de l'algorithme.

## Indice (ouvrir seulement si bloqué)

Calcule avec `filter` et `Math.round` ; teste zéro, total et répartition partielle.

[[04 - JavaScript avance/24 - Debug tests et qualite/Corriges/Corrige 03 - Écrire une fonction unitaire testable|Voir le corrigé]] · [[04 - JavaScript avance/24 - Debug tests et qualite/00 - Parcours|Retour au chapitre]]
