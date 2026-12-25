# TP 28-01 — Créer une base SQLite en mémoire

**Compétence :** Une base SQLite peut vivre en mémoire ou dans un fichier. Les contraintes doivent être déclarées au niveau SQL.

## Mission

Créer `createLibrary()` qui construit une base SQLite en mémoire, une table `books` et active les contraintes de clés étrangères.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/28 - SQLite et validation/01 - Cours|cours]].
2. Ouvrir `Code/CH28-TP01-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

La table existe ; un titre vide est refusé par une contrainte SQL ; les clés étrangères sont activées.

## Indice (si bloqué)

Importer `DatabaseSync` de `node:sqlite`, puis appeler `db.exec` avec le schéma.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/28 - SQLite et validation/Corriges/Corrige 01 - Créer une base SQLite en mémoire|Ouvrir le corrigé après tentative]] · [[05 - Node et production/28 - SQLite et validation/00 - Parcours|Retour au parcours]]
