# TP 28-03 — Insérer et consulter avec des requêtes préparées

**Compétence :** Un placeholder `?` sépare la structure SQL de la valeur utilisateur : il prévient les injections de paramètres.

## Mission

Écrire `createBookStore(db)` avec `addBook(title)` et `findBook(id)` sans concaténer les entrées dans du SQL.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/28 - SQLite et validation/01 - Cours|cours]].
2. Ouvrir `Code/CH28-TP03-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

Le titre inséré est retrouvé avec un identifiant ; une recherche absente retourne `null` ; les apostrophes sont conservées.

## Indice (si bloqué)

Préparer une fois `INSERT ... VALUES (?)` et `SELECT ... WHERE id = ?`.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/28 - SQLite et validation/Corriges/Corrige 03 - Insérer et consulter avec des requêtes préparées|Ouvrir le corrigé après tentative]] · [[05 - Node et production/28 - SQLite et validation/00 - Parcours|Retour au parcours]]
