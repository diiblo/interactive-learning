# TP 28-02 — Valider un livre côté serveur

**Compétence :** Valider à la frontière serveur : les formulaires du navigateur peuvent être modifiés ou contournés.

## Mission

Écrire `validateBook(input)` qui normalise titre/auteur et valide stock avant une insertion.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/28 - SQLite et validation/01 - Cours|cours]].
2. Ouvrir `Code/CH28-TP02-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

Les espaces extérieurs sont supprimés ; titre et auteur de 2 à 100 caractères ; stock entier entre 0 et 10000 ; entrées erronées rejetées.

## Indice (si bloqué)

Verifier `typeof input`, `trim`, `Number.isInteger` ; retourner un nouvel objet.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/28 - SQLite et validation/Corriges/Corrige 02 - Valider un livre côté serveur|Ouvrir le corrigé après tentative]] · [[05 - Node et production/28 - SQLite et validation/00 - Parcours|Retour au parcours]]
