# Corrigé — TP 26-06 : CRUD en transaction

**Énoncé :** [[TP 26-06 - CRUD en transaction]] · **Cours :** [[26 - SQLite, SQLx et CRUD fullstack]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```rust
async fn creer_avec_contenu(pool:&sqlx::SqlitePool,uid:i64,title:&str,content:&str)->Result<i64,sqlx::Error>{
 let mut tx=pool.begin().await?;
 let r=sqlx::query("INSERT INTO notes(owner_id,title) VALUES (?,?)")
 .bind(uid).bind(title).execute(&mut *tx).await?;
 let id=r.last_insert_rowid();
 sqlx::query("UPDATE notes SET content=? WHERE id=? AND owner_id=?")
 .bind(content).bind(id).bind(uid).execute(&mut *tx).await?;
 tx.commit().await?; Ok(id)
}
```

## Comprendre la solution
Le pool et le schéma de la leçon doivent être prêts ; tester une erreur pour vérifier le rollback.

## Test à réaliser
Écritures atomiques ; rollback automatique en cas d’erreur.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
