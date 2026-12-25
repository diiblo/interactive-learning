# TP 22-02 — Extraire les étiquettes uniques

**Niveau :** Découverte · **Durée indicative :** 15–20 min

## Objectif et consigne

Écris `uniqueLabels(tasks)` qui renvoie un tableau d’étiquettes distinctes, dans leur ordre de première apparition. Les tâches ont `labels: string[]`. Respecte la casse.

## Fichier à compléter

`CH22-TP02-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

Parcours les tableaux puis ajoute à un `Set`; transforme avec `[...set]`.

[[04 - JavaScript avance/22 - Collections dates et regex/Corriges/Corrige 02 - Extraire les étiquettes uniques|Voir le corrigé]] · [[04 - JavaScript avance/22 - Collections dates et regex/00 - Parcours|Retour au chapitre]]
