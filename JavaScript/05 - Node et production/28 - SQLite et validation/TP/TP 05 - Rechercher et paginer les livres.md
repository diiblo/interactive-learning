# TP 28-05 — Rechercher et paginer les livres

**Compétence :** Le tri fixe et la pagination SQL évitent de charger toute la table dans la mémoire du serveur.

## Mission

Écrire `searchBooks(db,{query,limit,offset})` avec filtre titre, pagination bornée et ordre déterministe.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/28 - SQLite et validation/01 - Cours|cours]].
2. Ouvrir `Code/CH28-TP05-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

Ignore la casse ASCII pour la recherche ; limit entre 1 et 50 ; offset >= 0 ; recherche vide autorisée.

## Indice (si bloqué)

`LIKE ?` avec motif passé comme paramètre ; échapper `%`, `_` et `\` pour la recherche littérale.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/28 - SQLite et validation/Corriges/Corrige 05 - Rechercher et paginer les livres|Ouvrir le corrigé après tentative]] · [[05 - Node et production/28 - SQLite et validation/00 - Parcours|Retour au parcours]]
