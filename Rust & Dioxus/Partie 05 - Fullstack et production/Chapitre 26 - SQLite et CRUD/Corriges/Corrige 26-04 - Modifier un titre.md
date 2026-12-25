# Corrigé — TP 26-04 : Modifier un titre

**Énoncé :** [[TP 26-04 - Modifier un titre]] · **Cours :** [[26 - SQLite, SQLx et CRUD fullstack]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```rust
async fn modifier(pool:&sqlx::SqlitePool,id:i64,uid:i64,title:&str)->Result<bool,sqlx::Error>{
 let r=sqlx::query("UPDATE notes SET title=? WHERE id=? AND owner_id=?")
 .bind(title).bind(id).bind(uid).execute(pool).await?;Ok(r.rows_affected()==1)
}
```

## Comprendre la solution
L’UPDATE doit inclure le propriétaire dans le WHERE.

## Test à réaliser
Une ligne au plus affectée ; 0 si autre propriétaire.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
