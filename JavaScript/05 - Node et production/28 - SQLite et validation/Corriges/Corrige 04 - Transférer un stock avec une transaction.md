# Corrigé 28-04 — Transférer un stock avec une transaction

## Résultat attendu

Si le stock est insuffisant, aucun changement ; sinon somme des stocks inchangée ; quantité positive obligatoire.

## Solution complète

```javascript
export function transferStock(db, sourceId, targetId, quantity) {
  if (!Number.isInteger(quantity) || quantity <= 0 || sourceId === targetId) throw new Error('Transfert invalide');
  db.exec('BEGIN IMMEDIATE');
  try {
    const source = db.prepare('SELECT stock FROM books WHERE id=?').get(sourceId);
    const target = db.prepare('SELECT id FROM books WHERE id=?').get(targetId);
    if (!source || !target || source.stock < quantity) throw new Error('Stock insuffisant ou livre absent');
    db.prepare('UPDATE books SET stock=stock-? WHERE id=?').run(quantity,sourceId);
    db.prepare('UPDATE books SET stock=stock+? WHERE id=?').run(quantity,targetId);
    db.exec('COMMIT'); return true;
  } catch (error) { db.exec('ROLLBACK'); throw error; }
}
```

## Explication

`BEGIN` / `COMMIT` / `ROLLBACK` empêchent les demi-mises à jour. Une transaction doit rester brève.

**Pourquoi cette solution :** Contrôle la ligne source avant les deux UPDATE ; rollback dans le catch.

## Cas de vérification

```javascript
const {DatabaseSync}=await import('node:sqlite');const db=new DatabaseSync(':memory:');try {db.exec("CREATE TABLE books(id INTEGER PRIMARY KEY,stock INTEGER NOT NULL CHECK(stock>=0));INSERT INTO books VALUES (1,5),(2,3)");assert.equal(m.transferStock(db,1,2,4),true);assert.deepEqual(db.prepare('SELECT stock FROM books ORDER BY id').all().map(x=>x.stock),[1,7]);assert.throws(()=>m.transferStock(db,1,2,3));assert.deepEqual(db.prepare('SELECT stock FROM books ORDER BY id').all().map(x=>x.stock),[1,7]);}finally{db.close();}
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/28 - SQLite et validation/TP/TP 04 - Transférer un stock avec une transaction|Retour au TP]] · [[05 - Node et production/28 - SQLite et validation/00 - Parcours|Parcours du chapitre]]
