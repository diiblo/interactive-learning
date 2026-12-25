# Corrigé — TP 17-01 : Creer une table

Énoncé : [[TP 17-01 - Creer une table]] · Cours : [[17 - SQL et SQLite avec Rust]]

## Dépendances
`cargo add rusqlite --features bundled`.

## Solution de référence (`src/main.rs`)
```rust
use rusqlite::{Connection, Result, params};
fn main()->Result<()> {
 let db=Connection::open_in_memory()?;
 db.execute_batch("CREATE TABLE tasks(id INTEGER PRIMARY KEY,title TEXT NOT NULL CHECK(length(trim(title))>0),done INTEGER NOT NULL DEFAULT 0 CHECK(done IN (0,1)))")?;
 db.execute("INSERT INTO tasks(title) VALUES (?1)",params!["Rust"])?;
 let n:i64=db.query_row("SELECT COUNT(*) FROM tasks",[],|r|r.get(0))?;
 assert_eq!(n,1);
 Ok(())
}
```

## Explication
Observe les paramètres de requête, les contraintes SQLite et le traitement de `rusqlite::Result`. Un test utilisant une base en mémoire doit être reproductible.

## Résultat à vérifier
La table est créée sans erreur ; une insertion valide réussit.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[17 - Index des TP]].
