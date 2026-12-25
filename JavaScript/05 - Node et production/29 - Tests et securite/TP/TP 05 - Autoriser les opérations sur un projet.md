# TP 29-05 — Autoriser les opérations sur un projet

**Compétence :** L’interface peut masquer une action, mais l’API doit toujours revérifier le droit côté serveur.

## Mission

Écrire `canAccessProject(user,project,action)` avec les rôles `owner` et `member` associés à chaque projet.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/29 - Tests et securite/01 - Cours|cours]].
2. Ouvrir `Code/CH29-TP05-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

Lecture permise au propriétaire ou membre ; modification permise seulement au propriétaire ; utilisateur non concerné refusé.

## Indice (si bloqué)

`project.ownerId` et `project.memberIds` constituent la source de vérité.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/29 - Tests et securite/Corriges/Corrige 05 - Autoriser les opérations sur un projet|Ouvrir le corrigé après tentative]] · [[05 - Node et production/29 - Tests et securite/00 - Parcours|Retour au parcours]]
