# TP 23-01 — Séparer les sélecteurs du rendu

**Niveau :** Découverte · **Durée indicative :** 15–20 min

## Objectif et consigne

Crée `selectVisible(tasks, status, query)` qui ne touche pas au DOM et retourne une nouvelle liste filtrée par statut (`all` signifie tout) et titre, sans tenir compte de la casse.

## Fichier à compléter

`CH23-TP01-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

Garde cette fonction pure dans un module indépendant du navigateur.

[[04 - JavaScript avance/23 - Architecture et patterns/Corriges/Corrige 01 - Séparer les sélecteurs du rendu|Voir le corrigé]] · [[04 - JavaScript avance/23 - Architecture et patterns/00 - Parcours|Retour au chapitre]]
