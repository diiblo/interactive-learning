# Corrigé — TP 17-05 : Transaction atomique

Énoncé : [[TP 17-05 - Transaction atomique]] · Cours : [[17 - SQL et SQLite avec Rust]]

## Dépendances
`cargo add rusqlite --features bundled`.

## Solution de référence (`src/main.rs`)
```rust
use rusqlite::{Connection,Result,params};
fn main()->Result<()> {
 let mut db=Connection::open_in_memory()?;
 db.execute_batch("CREATE TABLE labels(name TEXT UNIQUE NOT NULL)")?;
 let operation: Result<()> = (|| {
    let tx=db.transaction()?;
    tx.execute("INSERT INTO labels VALUES (?1)",params!["A"])?;
    tx.execute("INSERT INTO labels VALUES (?1)",params!["A"])?;
    tx.commit()?;
    Ok(())
 })();
 assert!(operation.is_err());
 let total:i64=db.query_row("SELECT COUNT(*) FROM labels",[],|r|r.get(0))?;
 assert_eq!(total,0);
 Ok(())
}
```

## Explication
Observe les paramètres de requête, les contraintes SQLite et le traitement de `rusqlite::Result`. Un test utilisant une base en mémoire doit être reproductible.

## Résultat à vérifier
Après échec volontaire, aucune insertion n’est conservée.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[17 - Index des TP]].
