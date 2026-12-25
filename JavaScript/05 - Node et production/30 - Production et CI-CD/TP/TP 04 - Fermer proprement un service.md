# TP 30-04 — Fermer proprement un service

**Compétence :** Un processus en déploiement doit gérer SIGTERM et éviter de perdre les écritures en cours.

## Mission

Écrire `shutdown(server,closeDatabase)` pour arrêter les connexions entrantes, attendre `server.close` puis fermer la base.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/30 - Production et CI-CD/01 - Cours|cours]].
2. Ouvrir `Code/CH30-TP04-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

`server.close` et `closeDatabase` exécutés dans le bon ordre ; en cas d’erreur de fermeture, l’erreur remonte.

## Indice (si bloqué)

Utilise une Promise autour de `server.close(callback)` et un `finally` pour la base.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/30 - Production et CI-CD/Corriges/Corrige 04 - Fermer proprement un service|Ouvrir le corrigé après tentative]] · [[05 - Node et production/30 - Production et CI-CD/00 - Parcours|Retour au parcours]]
