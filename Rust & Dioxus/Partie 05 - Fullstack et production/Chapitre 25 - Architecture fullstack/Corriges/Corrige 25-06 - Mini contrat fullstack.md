# Corrigé — TP 25-06 : Mini contrat fullstack

**Énoncé :** [[TP 25-06 - Mini contrat fullstack]] · **Cours :** [[25 - Architecture fullstack et Server Functions]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```rust
use dioxus::prelude::*;
#[server]async fn chercher(prefixe:String)->Result<Vec<String>,ServerFnError>{
 if prefixe.chars().count()>50{return Err(ServerFnError::new("Filtre trop long"));}
 let base=["Rust","Dioxus","SQL"];
 Ok(base.into_iter().filter(|x|x.to_lowercase().contains(&prefixe.to_lowercase())).map(str::to_owned).collect())
}
```

## Comprendre la solution
Ce mini contrat introduit la validation avant l’accès aux véritables données.

## Test à réaliser
L’appel transmet un filtre et renvoie une liste de 0 à N éléments.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
