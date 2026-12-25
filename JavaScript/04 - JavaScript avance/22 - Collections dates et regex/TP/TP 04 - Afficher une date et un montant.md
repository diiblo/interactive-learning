# TP 22-04 — Afficher une date et un montant

**Niveau :** Application · **Durée indicative :** 20–35 min

## Objectif et consigne

Crée `displayInvoice(amount, isoDate, locale=fr-FR)` qui retourne `{date, amount}` grâce à `Intl.DateTimeFormat` et `Intl.NumberFormat`. Affiche la date en UTC pour éviter les écarts de fuseau horaire.

## Fichier à compléter

`CH22-TP04-depart.mjs` dans `Code/`. Ne modifie pas le fichier `solution`.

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

Construis la date à 12:00 UTC à partir du format ISO et utilise `timeZone: "UTC"`.

[[04 - JavaScript avance/22 - Collections dates et regex/Corriges/Corrige 04 - Afficher une date et un montant|Voir le corrigé]] · [[04 - JavaScript avance/22 - Collections dates et regex/00 - Parcours|Retour au chapitre]]
