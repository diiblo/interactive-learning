# TP 24-04 — Tester les transitions autorisées

**Niveau :** Application · **Durée indicative :** 20–35 min

## Objectif et consigne

Écris `moveTask(tasks,id,target)` qui retourne une nouvelle liste. Seuls `todo`, `doing`, `done` sont autorisés. Une tâche absente ou un statut inconnu déclenche une erreur. Ne modifie jamais la liste d’entrée.

## Fichier à compléter

`CH24-TP04-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

Teste le cas normal et les cas interdits ; protège l’invariant des états.

[[04 - JavaScript avance/24 - Debug tests et qualite/Corriges/Corrige 04 - Tester les transitions autorisées|Voir le corrigé]] · [[04 - JavaScript avance/24 - Debug tests et qualite/00 - Parcours|Retour au chapitre]]
