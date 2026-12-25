# Corrigé — TP 24-05 : API distante

**Énoncé :** [[TP 24-05 - API distante]] · **Cours :** [[24 - Asynchronisme, ressources et API]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
use serde::Deserialize;
#[derive(Deserialize,Clone)]struct Todo{ id:u32,title:String }
async fn charger()->Result<Vec<Todo>,String>{
 reqwest::get("https://jsonplaceholder.typicode.com/todos?_limit=5").await.map_err(|e|e.to_string())?
  .error_for_status().map_err(|e|e.to_string())?.json::<Vec<Todo>>().await.map_err(|e|e.to_string())
}
fn main(){dioxus::launch(App);}
#[component]fn App()->Element{
 let items=use_resource(||async{charger().await});
 rsx!{match &*items.read(){None=>rsx!{p{"Chargement..."}},Some(Err(e))=>rsx!{p{"Erreur : {e}"}},Some(Ok(l))=>rsx!{ul{for t in l{li{key:"{t.id}","{t.title}"}}}}}}
}
// Cargo.toml: serde avec derive ; reqwest avec json (et backend TLS adapté).
```

## Explication
Ne jamais supposer que le réseau est fiable ; `error_for_status` traite les réponses non 2xx.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **Chargement, succès avec titres, erreur réseau explicite.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
