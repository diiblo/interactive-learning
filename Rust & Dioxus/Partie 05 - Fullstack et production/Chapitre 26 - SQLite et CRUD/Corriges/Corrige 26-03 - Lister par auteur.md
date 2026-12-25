# Corrigé — TP 26-03 : Lister par auteur

**Énoncé :** [[TP 26-03 - Lister par auteur]] · **Cours :** [[26 - SQLite, SQLx et CRUD fullstack]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```rust
#[derive(sqlx::FromRow)]struct Note{id:i64,owner_id:i64,title:String,content:String}
async fn notes(pool:&sqlx::SqlitePool,uid:i64)->Result<Vec<Note>,sqlx::Error>{
 sqlx::query_as::<_,Note>("SELECT id,owner_id,title,content FROM notes WHERE owner_id=? ORDER BY id")
 .bind(uid).fetch_all(pool).await
}
```

## Comprendre la solution
L’identifiant `uid` doit être issu de la session serveur, jamais d’un formulaire client.

## Test à réaliser
Aucune note d’un autre propriétaire n’apparaît.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
