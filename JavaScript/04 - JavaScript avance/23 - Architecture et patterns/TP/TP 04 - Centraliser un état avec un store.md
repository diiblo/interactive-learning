# TP 23-04 — Centraliser un état avec un store

**Niveau :** Application · **Durée indicative :** 20–35 min

## Objectif et consigne

Écris `createStore(reducer, initialState)` avec `getState`, `dispatch`, `subscribe`. Le reducer doit retourner un nouvel état ; `dispatch` notifie les abonnés.

## Fichier à compléter

`CH23-TP04-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

Ne donne pas aux composants un accès direct à la variable `state` ; fais passer toute modification par `dispatch`.

[[04 - JavaScript avance/23 - Architecture et patterns/Corriges/Corrige 04 - Centraliser un état avec un store|Voir le corrigé]] · [[04 - JavaScript avance/23 - Architecture et patterns/00 - Parcours|Retour au chapitre]]
