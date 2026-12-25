# TP 22-05 — Valider un identifiant par regex

**Niveau :** Autonomie · **Durée indicative :** 35–50 min

## Objectif et consigne

Écris `parseTicketId(value)` qui accepte uniquement `TASK-` suivi de 4 chiffres et renvoie le nombre, sinon `null`. Exemple `TASK-0042` devient `42`.

## Fichier à compléter

`CH22-TP05-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

Une expression ancrée avec `^` et `$` évite d’accepter une sous-chaîne.

[[04 - JavaScript avance/22 - Collections dates et regex/Corriges/Corrige 05 - Valider un identifiant par regex|Voir le corrigé]] · [[04 - JavaScript avance/22 - Collections dates et regex/00 - Parcours|Retour au chapitre]]
