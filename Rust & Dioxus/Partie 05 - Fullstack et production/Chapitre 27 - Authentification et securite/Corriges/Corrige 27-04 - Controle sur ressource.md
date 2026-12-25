# Corrigé — TP 27-04 : Controle sur ressource

**Énoncé :** [[TP 27-04 - Controle sur ressource]] · **Cours :** [[27 - Authentification, sessions et securite]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```rust
async fn supprimer(pool:&sqlx::SqlitePool,id:i64,uid:i64)->Result<bool,sqlx::Error>{
 let r=sqlx::query("DELETE FROM notes WHERE id=? AND owner_id=?")
 .bind(id).bind(uid).execute(pool).await?;Ok(r.rows_affected()==1)
}
```

## Comprendre la solution
Contrôler la propriété directement dans la requête réduit les risques de confusion.

## Test à réaliser
Le SQL filtre simultanément `id` et `owner_id`.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
