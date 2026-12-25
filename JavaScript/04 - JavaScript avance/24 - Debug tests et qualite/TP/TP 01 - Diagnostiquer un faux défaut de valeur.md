# TP 24-01 — Diagnostiquer un faux défaut de valeur

**Niveau :** Découverte · **Durée indicative :** 15–20 min

## Objectif et consigne

Corrige un compteur : `0` est une valeur légitime. Écris `normalizeCount(value, fallback=10)` qui remplace seulement `null` et `undefined`, accepte les nombres entiers positifs ou nuls et lève une erreur autrement.

## Fichier à compléter

`CH24-TP01-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

`??` est plus adapté que `||` pour préserver `0`.

[[04 - JavaScript avance/24 - Debug tests et qualite/Corriges/Corrige 01 - Diagnostiquer un faux défaut de valeur|Voir le corrigé]] · [[04 - JavaScript avance/24 - Debug tests et qualite/00 - Parcours|Retour au chapitre]]
