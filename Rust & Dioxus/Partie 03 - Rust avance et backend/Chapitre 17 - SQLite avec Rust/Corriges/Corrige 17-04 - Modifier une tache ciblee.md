# Corrigé — TP 17-04 : Modifier une tache ciblee

Énoncé : [[TP 17-04 - Modifier une tache ciblee]] · Cours : [[17 - SQL et SQLite avec Rust]]

## Dépendances
`cargo add rusqlite --features bundled`.

## Solution de référence (`src/main.rs`)
```rust
use rusqlite::{Connection,Result,params};
fn main()->Result<()> {
 let db=Connection::open_in_memory()?;
 db.execute_batch("CREATE TABLE tasks(id INTEGER PRIMARY KEY,done INTEGER NOT NULL DEFAULT 0);INSERT INTO tasks(id) VALUES (1),(2)")?;
 let n=db.execute("UPDATE tasks SET done=1 WHERE id=?1",params![2])?;
 assert_eq!(n,1);
 let etat:i64=db.query_row("SELECT done FROM tasks WHERE id=1",[],|r|r.get(0))?;
 assert_eq!(etat,0);
 Ok(())
}
```

## Explication
Observe les paramètres de requête, les contraintes SQLite et le traitement de `rusqlite::Result`. Un test utilisant une base en mémoire doit être reproductible.

## Résultat à vérifier
La requête modifie exactement une ligne et préserve la tâche 1.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[17 - Index des TP]].
