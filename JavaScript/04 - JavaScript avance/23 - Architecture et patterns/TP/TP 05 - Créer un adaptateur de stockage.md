# TP 23-05 — Créer un adaptateur de stockage

**Niveau :** Autonomie · **Durée indicative :** 35–50 min

## Objectif et consigne

Écris `createStorageAdapter(storage,key=board)`. `storage` possède `getItem` et `setItem`. Expose `read(fallback)` et `write(value)`. Une donnée JSON invalide ou une erreur de lecture doit retourner le fallback.

## Fichier à compléter

`CH23-TP05-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

L’API navigateur `localStorage` peut échouer : isole-la derrière une interface testable.

[[04 - JavaScript avance/23 - Architecture et patterns/Corriges/Corrige 05 - Créer un adaptateur de stockage|Voir le corrigé]] · [[04 - JavaScript avance/23 - Architecture et patterns/00 - Parcours|Retour au chapitre]]
