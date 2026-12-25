# TP 29-06 — Limiter une série de requêtes

**Compétence :** Le limiteur en mémoire sert à l’apprentissage ; en production multi-instance, prévoir un stockage partagé.

## Mission

Créer `createRateLimiter({limit,windowMs,now})` avec `allow(key)` pour limiter les tentatives sur une fenêtre fixe.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/29 - Tests et securite/01 - Cours|cours]].
2. Ouvrir `Code/CH29-TP06-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

Les `limit` premières sont admises ; suivantes refusées ; le compteur est remis à zéro après la fenêtre.

## Indice (si bloqué)

Conserver pour chaque clé `start` et `count` ; utiliser une horloge injectable.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/29 - Tests et securite/Corriges/Corrige 06 - Limiter une série de requêtes|Ouvrir le corrigé après tentative]] · [[05 - Node et production/29 - Tests et securite/00 - Parcours|Retour au parcours]]
