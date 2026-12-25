# TP 24-06 — Fiabiliser un traitement de commandes

**Niveau :** Autonomie · **Durée indicative :** 35–50 min

## Objectif et consigne

Écris `applyCommand(tasks, command)` gérant `add`, `move`, `remove`. Vérifie IDs, titres non vides, statut autorisé et doublons. Retourne un nouvel état sans mutation. En cas d’action inconnue, lève une erreur.

## Fichier à compléter

`CH24-TP06-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

Sépare validation, mise à jour et refus ; couvre les chemins d’erreur avec des tests.

[[04 - JavaScript avance/24 - Debug tests et qualite/Corriges/Corrige 06 - Fiabiliser un traitement de commandes|Voir le corrigé]] · [[04 - JavaScript avance/24 - Debug tests et qualite/00 - Parcours|Retour au chapitre]]
