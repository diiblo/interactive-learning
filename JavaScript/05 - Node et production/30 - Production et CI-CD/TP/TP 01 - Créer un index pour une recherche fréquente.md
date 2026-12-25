# TP 30-01 — Créer un index pour une recherche fréquente

**Compétence :** Un index aide certaines lectures, mais alourdit les écritures : on mesure avant et après.

## Mission

Écrire `addSearchIndex(db)` : index sur la colonne `status` de la table `tasks` et exécuter un `EXPLAIN QUERY PLAN`.

## Travail demandé

1. Lire le rappel du [[05 - Node et production/30 - Production et CI-CD/01 - Cours|cours]].
2. Ouvrir `Code/CH30-TP01-depart.mjs` et compléter la fonction **sans ouvrir la solution**.
3. Tester ton fichier avec une donnée nominale, une limite et une entrée volontairement erronée.
4. Comparer ensuite avec la recette ci-dessous.

## Critères d’acceptation

L’index apparaît dans sqlite_master ; une requête sur status conserve un résultat correct.

## Indice (si bloqué)

`CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status)` ; ne promets pas qu’un index sera toujours choisi.

## Vérification

```bash
node --test "Ressources/Tests/lot10.test.mjs"
```

Le test automatique fourni importe le **corrigé de référence**, pas ton fichier de départ. Pour vérifier ton propre travail, recopie les assertions correspondantes et importe ton fichier `-depart.mjs` complété.

## Navigation

[[05 - Node et production/30 - Production et CI-CD/Corriges/Corrige 01 - Créer un index pour une recherche fréquente|Ouvrir le corrigé après tentative]] · [[05 - Node et production/30 - Production et CI-CD/00 - Parcours|Retour au parcours]]
