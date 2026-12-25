# TP 22-06 — Produire un rapport de tickets

**Niveau :** Autonomie · **Durée indicative :** 35–50 min

## Objectif et consigne

Écris `ticketReport(tasks, locale)` retournant `{count, byStatus, labels, totalFormatted}`. Les tickets ont `status`, `labels`, `cost`. Agrège les statuts avec `Map`, les tags avec `Set`, et formate le total en euros. Le résultat doit être sérialisable en JSON : convertis `Map` en objet.

## Fichier à compléter

`CH22-TP06-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

Compose les collections spécialisées en finissant par des valeurs simples pour l’UI.

[[04 - JavaScript avance/22 - Collections dates et regex/Corriges/Corrige 06 - Produire un rapport de tickets|Voir le corrigé]] · [[04 - JavaScript avance/22 - Collections dates et regex/00 - Parcours|Retour au chapitre]]
