# TP 23-06 — Assembler un service par injection

**Niveau :** Autonomie · **Durée indicative :** 35–50 min

## Objectif et consigne

Écris `createBoardService({repository, events})` avec `add(task)` et `move(id,status)`. `add` refuse les titres vides ; `move` refuse les statuts inconnus ou les ID absents. Après modification, émet `changed`. `repository` fournit `all()` et `save(task)`.

## Fichier à compléter

`CH23-TP06-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

Le service dépend d’interfaces injectées, pas directement du DOM ou de localStorage.

[[04 - JavaScript avance/23 - Architecture et patterns/Corriges/Corrige 06 - Assembler un service par injection|Voir le corrigé]] · [[04 - JavaScript avance/23 - Architecture et patterns/00 - Parcours|Retour au chapitre]]
