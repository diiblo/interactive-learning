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
