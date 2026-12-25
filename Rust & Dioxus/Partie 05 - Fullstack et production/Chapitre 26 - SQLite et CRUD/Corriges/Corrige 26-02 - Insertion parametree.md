# Corrigé — TP 26-02 : Insertion parametree

**Énoncé :** [[TP 26-02 - Insertion parametree]] · **Cours :** [[26 - SQLite, SQLx et CRUD fullstack]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```rust
async fn ajouter(pool:&sqlx::SqlitePool,uid:i64,title:&str)->Result<i64,sqlx::Error>{
 let r=sqlx::query("INSERT INTO notes(owner_id,title) VALUES (?,?)")
 .bind(uid).bind(title).execute(pool).await?;Ok(r.last_insert_rowid())
}
```

## Comprendre la solution
Les paramètres gardent les chaînes comme données, pas comme morceaux de SQL.

## Test à réaliser
Le titre contenant une apostrophe est sauvegardé correctement.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
