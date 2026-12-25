# Corrigé — TP 17-02 : Inserer avec parametres

Énoncé : [[TP 17-02 - Inserer avec parametres]] · Cours : [[17 - SQL et SQLite avec Rust]]

## Dépendances
`cargo add rusqlite --features bundled`.

## Solution de référence (`src/main.rs`)
```rust
use rusqlite::{Connection,Result,params};
fn main()->Result<()> {
 let db=Connection::open_in_memory()?;
 db.execute_batch("CREATE TABLE tasks(id INTEGER PRIMARY KEY,title TEXT NOT NULL)")?;
 let titre="Lire l'énoncé";
 db.execute("INSERT INTO tasks(title) VALUES (?1)",params![titre])?;
 let lu:String=db.query_row("SELECT title FROM tasks WHERE id=1",[],|r|r.get(0))?;
 assert_eq!(lu,titre);
 Ok(())
}
```

## Explication
Observe les paramètres de requête, les contraintes SQLite et le traitement de `rusqlite::Result`. Un test utilisant une base en mémoire doit être reproductible.

## Résultat à vérifier
La tâche `Lire l’énoncé` est enregistrée sans erreur de syntaxe.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[17 - Index des TP]].
