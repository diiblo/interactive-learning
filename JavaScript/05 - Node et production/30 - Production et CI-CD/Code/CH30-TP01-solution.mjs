export function addSearchIndex(db) {
  db.exec('CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status)');
  return db.prepare("SELECT name FROM sqlite_master WHERE type='index' AND name='idx_tasks_status'").get()?.name==='idx_tasks_status';
}
