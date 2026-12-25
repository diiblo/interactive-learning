# TP 30-02 — Mettre en cache avec une capacité bornée

**Compétence :** Un cache améliore les lectures répétées mais doit rester borné et être invalidé après une modification.

## Mission

Écrire `createLruCache(max)` avec `get`, `set`, `delete` en évacuant la clé la moins récemment utilisée.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/30 - Production et CI-CD/01 - Cours|cours]].
2. Ouvrir `Code/CH30-TP02-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

Après trois ajouts pour une capacité de deux, la plus ancienne disparaît ; un accès `get` rafraîchit sa priorité.

## Indice (si bloqué)

`Map` conserve l’ordre d’insertion : supprimer/réinsérer quand la clé est utilisée.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/30 - Production et CI-CD/Corriges/Corrige 02 - Mettre en cache avec une capacité bornée|Ouvrir le corrigé après tentative]] · [[05 - Node et production/30 - Production et CI-CD/00 - Parcours|Retour au parcours]]
