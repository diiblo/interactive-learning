# TP 29-01 — Calculer un total testable

**Compétence :** Une fonction pure ne dépend pas de l’horloge, du réseau ou du DOM : elle est très facile à tester.

## Mission

Créer `cartTotal(items)` et des cas de tests pour des prix en centimes et des quantités entières.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/29 - Tests et securite/01 - Cours|cours]].
2. Ouvrir `Code/CH29-TP01-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

Calcule en centimes sans flottants ; refuse quantité négative et prix non entier ; panier vide vaut 0.

## Indice (si bloqué)

Retourner la somme avec `reduce` après validation.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/29 - Tests et securite/Corriges/Corrige 01 - Calculer un total testable|Ouvrir le corrigé après tentative]] · [[05 - Node et production/29 - Tests et securite/00 - Parcours|Retour au parcours]]
