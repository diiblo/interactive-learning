# TP 25-06 — Prévoir l’ordre des tâches asynchrones

**Niveau :** Défi · **Durée indicative :** 45–55 min

## Mission

Créer une fonction asynchrone `executionOrder()` qui renvoie un tableau de messages montrant l’ordre synchrone, microtâche, timer.

## Résultat attendu

Le tableau final vaut `["synchrone", "microtâche", "timer"]`.

## Fichier de départ

`Code/CH25-TP06-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH25-TP06-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] Le tableau final vaut `["synchrone", "microtâche", "timer"]`.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Ajoute d’abord un message, `queueMicrotask`, puis `setTimeout(...,0)` ; attend un Promise qui se résout après le timer.

[[05 - Node et production/25 - Runtime Node et modules/Corriges/Corrige 06 - Prévoir l’ordre des tâches asynchrones|Consulter le corrigé]] · [[05 - Node et production/25 - Runtime Node et modules/00 - Parcours|Retour au chapitre]]
