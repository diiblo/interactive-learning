# TP 25-04 — Séparer une fonction en module ES

**Niveau :** Consolidation · **Durée indicative :** 35–45 min

## Mission

Écrire `formatDuration(totalMinutes)` en important la fonction fournie `splitDuration(minutes)` du module `CH25-utils.mjs`.

## Résultat attendu

`formatDuration(125)` vaut `"2 h 05 min"`, `formatDuration(9)` vaut `"0 h 09 min"`; entrées négatives rejetées.

## Fichier de départ

`Code/CH25-TP04-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH25-TP04-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] `formatDuration(125)` vaut `"2 h 05 min"`, `formatDuration(9)` vaut `"0 h 09 min"`; entrées négatives rejetées.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Le module utilitaire s’importe avec un chemin relatif et une extension `.mjs`.

[[05 - Node et production/25 - Runtime Node et modules/Corriges/Corrige 04 - Séparer une fonction en module ES|Consulter le corrigé]] · [[05 - Node et production/25 - Runtime Node et modules/00 - Parcours|Retour au chapitre]]
