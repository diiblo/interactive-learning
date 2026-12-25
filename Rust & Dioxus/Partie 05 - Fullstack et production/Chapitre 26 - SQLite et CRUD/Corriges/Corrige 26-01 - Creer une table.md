# Corrigé — TP 26-01 : Creer une table

**Énoncé :** [[TP 26-01 - Creer une table]] · **Cours :** [[26 - SQLite, SQLx et CRUD fullstack]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```sql
CREATE TABLE IF NOT EXISTS notes (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 owner_id INTEGER NOT NULL,
 title TEXT NOT NULL CHECK(length(trim(title)) BETWEEN 1 AND 120),
 content TEXT NOT NULL DEFAULT ''
);
```

## Comprendre la solution
La contrainte de titre protège aussi contre une écriture incorrecte hors interface.

## Test à réaliser
Contraintes sur ID/titre et owner_id.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
