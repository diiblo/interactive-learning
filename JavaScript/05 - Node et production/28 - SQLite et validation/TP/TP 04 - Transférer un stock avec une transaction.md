# TP 28-04 — Transférer un stock avec une transaction

**Compétence :** `BEGIN` / `COMMIT` / `ROLLBACK` empêchent les demi-mises à jour. Une transaction doit rester brève.

## Mission

Écrire `transferStock(db, sourceId, targetId, quantity)` pour déplacer des unités d’un stock à un autre de façon atomique.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/28 - SQLite et validation/01 - Cours|cours]].
2. Ouvrir `Code/CH28-TP04-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

Si le stock est insuffisant, aucun changement ; sinon somme des stocks inchangée ; quantité positive obligatoire.

## Indice (si bloqué)

Contrôle la ligne source avant les deux UPDATE ; rollback dans le catch.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/28 - SQLite et validation/Corriges/Corrige 04 - Transférer un stock avec une transaction|Ouvrir le corrigé après tentative]] · [[05 - Node et production/28 - SQLite et validation/00 - Parcours|Retour au parcours]]
