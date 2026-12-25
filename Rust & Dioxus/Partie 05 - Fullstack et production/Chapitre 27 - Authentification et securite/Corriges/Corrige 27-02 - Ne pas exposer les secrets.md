# Corrigé — TP 27-02 : Ne pas exposer les secrets

**Énoncé :** [[TP 27-02 - Ne pas exposer les secrets]] · **Cours :** [[27 - Authentification, sessions et securite]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```rust
#[derive(serde::Serialize)]struct ProfilPublic{identifiant:i64,pseudo:String}
#[test]fn dto(){let p=ProfilPublic{identifiant:4,pseudo:"Ada".into()};
assert!(!serde_json::to_string(&p).unwrap().contains("hash"));}
```

## Comprendre la solution
Ne jamais renvoyer les colonnes internes de la table utilisateur.

## Test à réaliser
Une sérialisation ne contient aucun `password_hash`.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
