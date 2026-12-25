# TP 30-06 — Automatiser les critères de publication

**Compétence :** Un pipeline vert est une condition nécessaire, pas une garantie de sécurité totale.

## Mission

Écrire `evaluateRelease(checks)` qui refuse la livraison si une étape obligatoire manque : tests, sécurité, sauvegarde et configuration.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/30 - Production et CI-CD/01 - Cours|cours]].
2. Ouvrir `Code/CH30-TP06-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

`ready` vrai uniquement si les quatre contrôles sont vrais ; `missing` indique exactement les vérifications manquantes.

## Indice (si bloqué)

Utilise une liste constante de clés et des booléens stricts.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/30 - Production et CI-CD/Corriges/Corrige 06 - Automatiser les critères de publication|Ouvrir le corrigé après tentative]] · [[05 - Node et production/30 - Production et CI-CD/00 - Parcours|Retour au parcours]]
