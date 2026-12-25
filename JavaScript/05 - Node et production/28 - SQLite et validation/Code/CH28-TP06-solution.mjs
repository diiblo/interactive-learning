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
