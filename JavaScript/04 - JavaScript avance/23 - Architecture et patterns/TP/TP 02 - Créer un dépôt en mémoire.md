# TP 23-02 — Créer un dépôt en mémoire

**Niveau :** Découverte · **Durée indicative :** 15–20 min

## Objectif et consigne

Écris `createRepository(seed=[])` qui expose `all()` et `save(task)`. Stocke les éléments dans un `Map` privé. Écrase un élément ayant le même ID ; les résultats doivent être copiés pour éviter la mutation externe.

## Fichier à compléter

`CH23-TP02-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

Une closure garde le `Map` privé ; `structuredClone` isole les valeurs.

[[04 - JavaScript avance/23 - Architecture et patterns/Corriges/Corrige 02 - Créer un dépôt en mémoire|Voir le corrigé]] · [[04 - JavaScript avance/23 - Architecture et patterns/00 - Parcours|Retour au chapitre]]
