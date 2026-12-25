# Corrigé — TP 25-05 : Service et interface

**Énoncé :** [[TP 25-05 - Service et interface]] · **Cours :** [[25 - Architecture fullstack et Server Functions]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```rust
use dioxus::prelude::*;
#[server]async fn bonjour(nom:String)->Result<String,ServerFnError>{Ok(format!("Bonjour {nom}"))}
#[component]fn App()->Element{
 let mut resultat=use_signal(||"Prêt".to_string());
 rsx!{button{onclick:move |_|{spawn(async move{
 resultat.set("Chargement".into());
 match bonjour("Ada".into()).await{Ok(s)=>resultat.set(s),Err(_)=>resultat.set("Échec".into())}
 });},"Appeler"}p{"{resultat}"}}
}
```

## Comprendre la solution
L’interface s’occupe de l’affichage ; le service exécute l’opération.

## Test à réaliser
Le bouton déclenche l’appel ; les erreurs ne provoquent pas de panic.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
