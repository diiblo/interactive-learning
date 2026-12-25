# TP 24-05 — Injecter une horloge de test

**Niveau :** Autonomie · **Durée indicative :** 35–50 min

## Objectif et consigne

Écris `isOverdue(task, now)` pour identifier une échéance passée, sans dépendre de `Date.now()`. Les dates sont au format `YYYY-MM-DD`, comparées au jour UTC de `now`. Une tâche terminée n’est jamais en retard.

## Fichier à compléter

`CH24-TP05-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

L’injection de la date courante rend les tests déterministes.

[[04 - JavaScript avance/24 - Debug tests et qualite/Corriges/Corrige 05 - Injecter une horloge de test|Voir le corrigé]] · [[04 - JavaScript avance/24 - Debug tests et qualite/00 - Parcours|Retour au chapitre]]
