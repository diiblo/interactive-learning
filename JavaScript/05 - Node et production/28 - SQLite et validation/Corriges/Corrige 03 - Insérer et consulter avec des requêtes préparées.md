# Corrigé 28-03 — Insérer et consulter avec des requêtes préparées

## Résultat attendu

Le titre inséré est retrouvé avec un identifiant ; une recherche absente retourne `null` ; les apostrophes sont conservées.

## Solution complète

```javascript
export function createBookStore(db) {
  const insert = db.prepare('INSERT INTO books(title) VALUES (?)');
  const find = db.prepare('SELECT id,title FROM books WHERE id = ?');
  return {
    addBook(title) {
      if (typeof title !== 'string' || !title.trim()) throw new Error('Titre obligatoire');
      const result = insert.run(title.trim());
      return Number(result.lastInsertRowid);
    },
    findBook(id) { return find.get(id) ?? null; }
  };
}
```

## Explication

Un placeholder `?` sépare la structure SQL de la valeur utilisateur : il prévient les injections de paramètres.

**Pourquoi cette solution :** Préparer une fois `INSERT ... VALUES (?)` et `SELECT ... WHERE id = ?`.

## Cas de vérification

```javascript
const {DatabaseSync}=await import('node:sqlite');const db=new DatabaseSync(':memory:');try {db.exec('CREATE TABLE books(id INTEGER PRIMARY KEY,title TEXT NOT NULL)');const store=m.createBookStore(db);const id=store.addBook("L'histoire de l'eau");assert.equal(store.findBook(id).title,"L'histoire de l'eau");assert.equal(store.findBook(999),null);assert.throws(()=>store.addBook('  '));}finally{db.close();}
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/28 - SQLite et validation/TP/TP 03 - Insérer et consulter avec des requêtes préparées|Retour au TP]] · [[05 - Node et production/28 - SQLite et validation/00 - Parcours|Parcours du chapitre]]
