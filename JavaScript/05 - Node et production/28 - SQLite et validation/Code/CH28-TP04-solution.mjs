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
