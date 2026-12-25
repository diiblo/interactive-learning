# TP 28-06 — Conserver les données après redémarrage

**Compétence :** À la différence de `:memory:`, le nom de fichier persiste. L’application doit prévoir sauvegardes et migrations.

## Mission

Écrire `openCatalog(file)` : ouvrir une base sur disque, créer le schéma si absent et retourner `db`, `add` et `list`.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/28 - SQLite et validation/01 - Cours|cours]].
2. Ouvrir `Code/CH28-TP06-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

Après fermeture puis réouverture du même fichier, le livre existe toujours ; stock négatif refusé par SQLite.

## Indice (si bloqué)

`CREATE TABLE IF NOT EXISTS` ; opérations paramétrées ; fermer `db.close()` quand le serveur s’arrête.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/28 - SQLite et validation/Corriges/Corrige 06 - Conserver les données après redémarrage|Ouvrir le corrigé après tentative]] · [[05 - Node et production/28 - SQLite et validation/00 - Parcours|Retour au parcours]]
