# Corrigé — TP 25-04 : DTO de reponse

**Énoncé :** [[TP 25-04 - DTO de reponse]] · **Cours :** [[25 - Architecture fullstack et Server Functions]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```rust
#[derive(serde::Serialize,serde::Deserialize,Debug)]
struct ProfilPublic{ id:i64,pseudo:String }
#[test]fn profil(){let p=ProfilPublic{id:1,pseudo:"Ada".into()};
let json=serde_json::to_string(&p).unwrap();assert!(!json.contains("password"));}
```

## Comprendre la solution
Les DTO sont un contrat public distinct des données de stockage.

## Test à réaliser
Le JSON final contient ID et pseudo, sans mot de passe.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
