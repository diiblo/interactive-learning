# Corrigé 28-01 — Créer une base SQLite en mémoire

## Résultat attendu

La table existe ; un titre vide est refusé par une contrainte SQL ; les clés étrangères sont activées.

## Solution complète

```javascript
import { DatabaseSync } from 'node:sqlite';
export function createLibrary() {
  const db = new DatabaseSync(':memory:');
  db.exec(`PRAGMA foreign_keys = ON;
    CREATE TABLE books (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL CHECK(length(trim(title)) > 0),
      stock INTEGER NOT NULL DEFAULT 0 CHECK(stock >= 0)
    ) STRICT;`);
  return db;
}
```

## Explication

Une base SQLite peut vivre en mémoire ou dans un fichier. Les contraintes doivent être déclarées au niveau SQL.

**Pourquoi cette solution :** Importer `DatabaseSync` de `node:sqlite`, puis appeler `db.exec` avec le schéma.

## Cas de vérification

```javascript
const db=m.createLibrary(); try { assert.equal(db.prepare('PRAGMA foreign_keys').get().foreign_keys,1);assert.equal(db.prepare("SELECT count(*) AS n FROM sqlite_master WHERE type='table' AND name='books'").get().n,1);assert.throws(()=>db.prepare('INSERT INTO books(title, stock) VALUES (?,?)').run('',2)); } finally { db.close(); }
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/28 - SQLite et validation/TP/TP 01 - Créer une base SQLite en mémoire|Retour au TP]] · [[05 - Node et production/28 - SQLite et validation/00 - Parcours|Parcours du chapitre]]
