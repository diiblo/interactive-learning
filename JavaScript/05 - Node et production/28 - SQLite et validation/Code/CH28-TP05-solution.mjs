export function searchBooks(db, { query = '', limit = 10, offset = 0 } = {}) {
  if (typeof query !== 'string' || !Number.isInteger(limit) || limit < 1 || limit > 50 ||
      !Number.isInteger(offset) || offset < 0) throw new RangeError('Pagination invalide');
  const escaped = query.trim().replace(/[\\%_]/g, c => '\\' + c);
  return db.prepare("SELECT id,title FROM books WHERE title LIKE ? ESCAPE '\\' ORDER BY id LIMIT ? OFFSET ?")
    .all(`%${escaped}%`, limit, offset);
}
