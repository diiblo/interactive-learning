# Corrigé — TP 27-03 : Verifier une session

**Énoncé :** [[TP 27-03 - Verifier une session]] · **Cours :** [[27 - Authentification, sessions et securite]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```rust
struct Session{uid:i64,expiration:i64}
fn verifier(session:Option<&Session>,maintenant:i64)->Result<i64,&'static str>{
 match session{Some(s) if s.expiration>maintenant=>Ok(s.uid),_=>Err("non authentifié")}
}
#[test]fn expire(){let s=Session{uid:1,expiration:10};assert!(verifier(Some(&s),10).is_err());}
```

## Comprendre la solution
Maquette pure : en production le cookie opaque doit être validé dans le stockage serveur.

## Test à réaliser
Session expirée ou absente → refus.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
