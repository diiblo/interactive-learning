# TP 22-03 — Trier des échéances ISO

**Niveau :** Application · **Durée indicative :** 20–35 min

## Objectif et consigne

Écris `sortByDueDate(tasks)` sans muter l’entrée. Les échéances sont des dates `YYYY-MM-DD` valides ; les tâches sans échéance vont à la fin.

## Fichier à compléter

`CH22-TP03-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

Utilise `toSorted` si disponible ou `[...tasks].sort`; l’ordre ISO est chronologique pour ce format.

[[04 - JavaScript avance/22 - Collections dates et regex/Corriges/Corrige 03 - Trier des échéances ISO|Voir le corrigé]] · [[04 - JavaScript avance/22 - Collections dates et regex/00 - Parcours|Retour au chapitre]]
