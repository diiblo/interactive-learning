# TP 26-01 — Construire un chemin portable

**Niveau :** Découverte · **Durée indicative :** 20–30 min

## Mission

Écrire `reportPath(folder, name)` renvoyant un chemin de fichier `.json` ; interdire séparateurs, `..` et noms vides.

## Résultat attendu

`reportPath("/tmp/data","vente")` se termine par `vente.json` ; `../secret` est rejeté.

## Fichier de départ

`Code/CH26-TP01-depart.mjs` — **ne regarde pas la solution avant d’avoir essayé.**

**Démarrer :** depuis `Code/`, ouvre `CH26-TP01-depart.mjs`. Le fichier peut être importé dans un script de test ou utilisé dans un petit script qui appelle la fonction exportée.

## Travail demandé

1. Décris le résultat que tu souhaites obtenir et au moins deux exemples d’entrée/sortie.
2. Complète la fonction ou le serveur, sans modifier son contrat.
3. Exécute un cas nominal et un cas limite ; note les erreurs rencontrées.
4. Répare et explique ton code. Compare seulement ensuite avec le corrigé.

## Critères de validation

- [ ] `reportPath("/tmp/data","vente")` se termine par `vente.json` ; `../secret` est rejeté.
- [ ] Je peux justifier mes choix et expliquer un cas limite.
- [ ] Je sais exécuter ma solution et comparer les résultats.

## Indice facultatif

Utilise `node:path`, une règle stricte sur le nom, puis `path.join`.

[[05 - Node et production/26 - Fichiers processus et CLI/Corriges/Corrige 01 - Construire un chemin portable|Consulter le corrigé]] · [[05 - Node et production/26 - Fichiers processus et CLI/00 - Parcours|Retour au chapitre]]
