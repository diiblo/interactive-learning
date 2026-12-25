# TP 30-05 — Distinguer disponibilité et préparation

**Compétence :** `/health` indique que le processus répond ; `/ready` indique qu’il peut réellement servir du trafic.

## Mission

Écrire `healthStatus({databaseReady,shuttingDown})` pour obtenir le bon code HTTP de l’endpoint /ready.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/30 - Production et CI-CD/01 - Cours|cours]].
2. Ouvrir `Code/CH30-TP05-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

200 si la base répond et si le serveur accepte encore les requêtes ; 503 sinon.

## Indice (si bloqué)

Un objet de résultat avec `status` et `body` est facile à tester.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/30 - Production et CI-CD/Corriges/Corrige 05 - Distinguer disponibilité et préparation|Ouvrir le corrigé après tentative]] · [[05 - Node et production/30 - Production et CI-CD/00 - Parcours|Retour au parcours]]
