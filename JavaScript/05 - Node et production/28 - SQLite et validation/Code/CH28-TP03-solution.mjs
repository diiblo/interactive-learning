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
