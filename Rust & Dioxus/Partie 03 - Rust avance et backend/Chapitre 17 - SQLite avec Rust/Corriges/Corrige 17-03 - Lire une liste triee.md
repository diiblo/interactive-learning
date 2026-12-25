# Corrigé — TP 17-03 : Lire une liste triee

Énoncé : [[TP 17-03 - Lire une liste triee]] · Cours : [[17 - SQL et SQLite avec Rust]]

## Dépendances
`cargo add rusqlite --features bundled`.

## Solution de référence (`src/main.rs`)
```rust
use rusqlite::{Connection,Result,params};
fn main()->Result<()> {
 let db=Connection::open_in_memory()?;
 db.execute_batch("CREATE TABLE tasks(title TEXT NOT NULL)")?;
 for titre in ["C","A","B"] { db.execute("INSERT INTO tasks(title) VALUES (?1)",params![titre])?; }
 let mut stmt=db.prepare("SELECT title FROM tasks ORDER BY title")?;
 let lignes=stmt.query_map([],|r|r.get::<_,String>(0))?;
 let titres:Vec<String>=lignes.collect::<Result<_>>()?;
 assert_eq!(titres,["A","B","C"]);
 Ok(())
}
```

## Explication
Observe les paramètres de requête, les contraintes SQLite et le traitement de `rusqlite::Result`. Un test utilisant une base en mémoire doit être reproductible.

## Résultat à vérifier
La liste renvoyée est triée A, B, C.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[17 - Index des TP]].
