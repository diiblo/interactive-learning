# TP 24-02 — Valider des données aux frontières

**Niveau :** Découverte · **Durée indicative :** 15–20 min

## Objectif et consigne

Écris `parsePage(raw)` acceptant un entier positif (nombre ou chaîne décimale sans espaces) ; renvoie `1` pour entrée vide et lève `RangeError` en cas d’entrée invalide.

## Fichier à compléter

`CH24-TP02-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

Ne traite pas automatiquement `Number("")` comme une page légitime.

[[04 - JavaScript avance/24 - Debug tests et qualite/Corriges/Corrige 02 - Valider des données aux frontières|Voir le corrigé]] · [[04 - JavaScript avance/24 - Debug tests et qualite/00 - Parcours|Retour au chapitre]]
