# Corrigé — TP 27-01 : Qui peut modifier

**Énoncé :** [[TP 27-01 - Qui peut modifier]] · **Cours :** [[27 - Authentification, sessions et securite]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```rust
fn autorise(uid:i64,owner:i64)->bool{uid==owner}
#[test]fn droits(){assert!(autorise(2,2));assert!(!autorise(1,2));}
```

## Comprendre la solution
L’interface peut cacher le bouton, mais seule la validation serveur protège.

## Test à réaliser
Un compte externe ne peut pas modifier la note.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
