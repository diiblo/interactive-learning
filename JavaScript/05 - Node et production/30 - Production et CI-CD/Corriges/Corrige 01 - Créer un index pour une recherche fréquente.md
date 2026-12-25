# Corrigé 30-01 — Créer un index pour une recherche fréquente

## Résultat attendu

L’index apparaît dans sqlite_master ; une requête sur status conserve un résultat correct.

## Solution complète

```javascript
export function addSearchIndex(db) {
  db.exec('CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status)');
  return db.prepare("SELECT name FROM sqlite_master WHERE type='index' AND name='idx_tasks_status'").get()?.name==='idx_tasks_status';
}
```

## Explication

Un index aide certaines lectures, mais alourdit les écritures : on mesure avant et après.

**Pourquoi cette solution :** `CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status)` ; ne promets pas qu’un index sera toujours choisi.

## Cas de vérification

```javascript
const {DatabaseSync}=await import('node:sqlite');const db=new DatabaseSync(':memory:');try{db.exec("CREATE TABLE tasks(id INTEGER PRIMARY KEY,status TEXT);INSERT INTO tasks(status) VALUES ('todo'),('done')");assert.equal(m.addSearchIndex(db),true);assert.equal(db.prepare('SELECT COUNT(*) AS n FROM tasks WHERE status=?').get('done').n,1);}finally{db.close();}
```

Les noms `m`, `assert` et `tmp` dans cet extrait correspondent à l’environnement de test `Ressources/Tests/lot10.test.mjs`. Exécute la suite depuis la racine du coffre.

## Pour aller plus loin

Refais la fonction sans regarder la solution et teste un cas limite supplémentaire lié au contrôle des entrées.

[[05 - Node et production/30 - Production et CI-CD/TP/TP 01 - Créer un index pour une recherche fréquente|Retour au TP]] · [[05 - Node et production/30 - Production et CI-CD/00 - Parcours|Parcours du chapitre]]
