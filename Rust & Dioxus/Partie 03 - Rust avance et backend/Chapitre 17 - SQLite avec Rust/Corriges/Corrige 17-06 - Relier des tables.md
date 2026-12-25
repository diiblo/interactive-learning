# Corrigé — TP 17-06 : Relier des tables

Énoncé : [[TP 17-06 - Relier des tables]] · Cours : [[17 - SQL et SQLite avec Rust]]

## Dépendances
`cargo add rusqlite --features bundled`.

## Solution de référence (`src/main.rs`)
```rust
use rusqlite::{Connection,Result,params};
fn main()->Result<()> {
 let db=Connection::open_in_memory()?;
 db.execute_batch("PRAGMA foreign_keys=ON; CREATE TABLE categories(id INTEGER PRIMARY KEY,name TEXT NOT NULL); CREATE TABLE tasks(id INTEGER PRIMARY KEY,title TEXT NOT NULL,category_id INTEGER REFERENCES categories(id));INSERT INTO categories VALUES(1,'Rust'),(2,'Autre');INSERT INTO tasks VALUES(1,'Ownership',1),(2,'Docker',2)")?;
 let mut s=db.prepare("SELECT t.title FROM tasks t JOIN categories c ON t.category_id=c.id WHERE c.name=?1")?;
 let titres:Vec<String>=s.query_map(params!["Rust"],|r|r.get(0))?.collect::<Result<_>>()?;
 assert_eq!(titres,["Ownership"]);
 Ok(())
}
```

## Explication
Observe les paramètres de requête, les contraintes SQLite et le traitement de `rusqlite::Result`. Un test utilisant une base en mémoire doit être reproductible.

## Résultat à vérifier
La requête retourne seulement les tâches de la catégorie Rust.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[17 - Index des TP]].
