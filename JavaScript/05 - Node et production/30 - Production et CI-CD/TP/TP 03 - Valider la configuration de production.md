# TP 30-03 — Valider la configuration de production

**Compétence :** La configuration doit venir de l’environnement, jamais de mots de passe ou secrets en dur.

## Mission

Créer `loadConfig(env)` pour lire `PORT`, `HOST`, `DB_FILE`, `NODE_ENV` ; refuser une configuration incohérente.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/30 - Production et CI-CD/01 - Cours|cours]].
2. Ouvrir `Code/CH30-TP03-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

PORT entier 1–65535 ; HOST fixé à 127.0.0.1 par défaut ; DB_FILE non vide ; mode production ou development.

## Indice (si bloqué)

N’utilise pas `Number(x)||3000` qui transforme accidentellement `0` en valeur valide.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/30 - Production et CI-CD/Corriges/Corrige 03 - Valider la configuration de production|Ouvrir le corrigé après tentative]] · [[05 - Node et production/30 - Production et CI-CD/00 - Parcours|Retour au parcours]]
