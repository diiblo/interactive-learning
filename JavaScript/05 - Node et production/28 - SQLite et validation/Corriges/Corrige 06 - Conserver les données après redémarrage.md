# Corrigé 28-06 — Conserver les données après redémarrage

## Résultat attendu

Après fermeture puis réouverture du même fichier, le livre existe toujours ; stock négatif refusé par SQLite.

## Solution complète

```javascript
import { DatabaseSync } from 'node:sqlite';
export function openCatalog(file) {
  const db = new DatabaseSync(file);
  db.exec(`PRAGMA foreign_keys=ON;
    CREATE TABLE IF NOT EXISTS books (id INTEGER PRIMARY KEY,title TEXT NOT NULL CHECK(length(trim(title))>0),stock INTEGER NOT NULL CHECK(stock>=0)) STRICT;`);
  const insert=db.prepare('INSERT INTO books(title,stock) VALUES (?,?)');
  const list=db.prepare('SELECT id,title,stock FROM books ORDER BY id');
  return {
    db,
    add(title,stock=0) {
      if(typeof title!=='string' || !title.trim() || !Number.isInteger(stock)) throw new Error('Livre invalide');
      return Number(insert.run(title.trim(),stock).lastInsertRowid);
    },
    list(){return list.all();},
    close(){db.close();}
  };
}
```

## Explication

À la différence de `:memory:`, le nom de fichier persiste. L’application doit prévoir sauvegardes et migrations.

**Pourquoi cette solution :** `CREATE TABLE IF NOT EXISTS` ; opérations paramétrées ; fermer `db.close()` quand le serveur s’arrête.

## Cas de vérification

```javascript
const file=path.join(tmp,'catalog.sqlite');let db=m.openCatalog(file);db.add('Dune',2);db.close();db=m.openCatalog(file);try {assert.equal(db.list()[0].title,'Dune');assert.throws(()=>db.add('Bug',-1));}finally{db.close();}
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/28 - SQLite et validation/TP/TP 06 - Conserver les données après redémarrage|Retour au TP]] · [[05 - Node et production/28 - SQLite et validation/00 - Parcours|Parcours du chapitre]]
