# TP 25-03 — Lire les informations de la machine

**Niveau :** Application · **Durée indicative :** 30–40 min

## Mission

Utiliser le module natif `node:os` pour retourner le nombre de processeurs logiques et la mémoire totale en Mo.

## Résultat attendu

`machineInfo()` renvoie un objet `{ cpuCount, memoryMB, platform }` avec des nombres positifs.

## Fichier de départ

`Code/CH25-TP03-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH25-TP03-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] `machineInfo()` renvoie un objet `{ cpuCount, memoryMB, platform }` avec des nombres positifs.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

`availableParallelism()` ou `cpus().length` donnent une indication ; `totalmem()` renvoie des octets.

[[05 - Node et production/25 - Runtime Node et modules/Corriges/Corrige 03 - Lire les informations de la machine|Consulter le corrigé]] · [[05 - Node et production/25 - Runtime Node et modules/00 - Parcours|Retour au chapitre]]
