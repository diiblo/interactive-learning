# TP 29-04 — Générer des sessions non prévisibles

**Compétence :** Un identifiant de session n’est jamais un simple compteur ou un `Math.random`. Le cookie HttpOnly sera introduit dans ProjectHub.

## Mission

Écrire `createSessionStore({now,ttlMs})` : création de jeton cryptographiquement aléatoire, consultation et révocation.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/29 - Tests et securite/01 - Cours|cours]].
2. Ouvrir `Code/CH29-TP04-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

Chaque jeton est différent et long ; expiré il devient invalide ; après revoke il est invalide.

## Indice (si bloqué)

`randomBytes(32).toString("hex")`, `Map` et horloge injectable pour tester l’expiration.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/29 - Tests et securite/Corriges/Corrige 04 - Générer des sessions non prévisibles|Ouvrir le corrigé après tentative]] · [[05 - Node et production/29 - Tests et securite/00 - Parcours|Retour au parcours]]
