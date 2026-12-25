# Corrigé 28-05 — Rechercher et paginer les livres

## Résultat attendu

Ignore la casse ASCII pour la recherche ; limit entre 1 et 50 ; offset >= 0 ; recherche vide autorisée.

## Solution complète

```javascript
export function searchBooks(db, { query = '', limit = 10, offset = 0 } = {}) {
  if (typeof query !== 'string' || !Number.isInteger(limit) || limit < 1 || limit > 50 ||
      !Number.isInteger(offset) || offset < 0) throw new RangeError('Pagination invalide');
  const escaped = query.trim().replace(/[\\%_]/g, c => '\\' + c);
  return db.prepare("SELECT id,title FROM books WHERE title LIKE ? ESCAPE '\\' ORDER BY id LIMIT ? OFFSET ?")
    .all(`%${escaped}%`, limit, offset);
}
```

## Explication

Le tri fixe et la pagination SQL évitent de charger toute la table dans la mémoire du serveur.

**Pourquoi cette solution :** `LIKE ?` avec motif passé comme paramètre ; échapper `%`, `_` et `\` pour la recherche littérale.

## Cas de vérification

```javascript
const {DatabaseSync}=await import('node:sqlite');const db=new DatabaseSync(':memory:');try {db.exec("CREATE TABLE books(id INTEGER PRIMARY KEY,title TEXT);INSERT INTO books VALUES (1,'Dune'),(2,'Dunes'),(3,'Mer'),(4,'100% Nature')");assert.deepEqual(m.searchBooks(db,{query:'dun',limit:1,offset:1}).map(b=>b.title),['Dunes']);assert.equal(m.searchBooks(db,{query:'%'}).length,1);assert.throws(()=>m.searchBooks(db,{limit:0}));}finally{db.close();}
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/28 - SQLite et validation/TP/TP 05 - Rechercher et paginer les livres|Retour au TP]] · [[05 - Node et production/28 - SQLite et validation/00 - Parcours|Parcours du chapitre]]
