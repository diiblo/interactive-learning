# Corrigé — TP 25-02 : Valider un titre

**Énoncé :** [[TP 25-02 - Valider un titre]] · **Cours :** [[25 - Architecture fullstack et Server Functions]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```rust
fn titre(s:&str)->Result<String,&'static str>{
 let s=s.trim();if s.is_empty(){return Err("vide");}
 if s.chars().count()>120{return Err("trop long");}Ok(s.into())
}
#[test]fn cas(){assert!(titre(" ").is_err());assert_eq!(titre(" Rust ").unwrap(),"Rust");}
```

## Comprendre la solution
Tester les règles métier indépendamment du rendu.

## Test à réaliser
Tests sur espace, valeur valide et longueur limite.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
