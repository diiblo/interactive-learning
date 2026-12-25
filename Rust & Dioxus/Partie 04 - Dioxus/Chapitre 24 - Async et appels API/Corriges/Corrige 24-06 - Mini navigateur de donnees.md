# Corrigé — TP 24-06 : Mini navigateur de donnees

**Énoncé :** [[TP 24-06 - Mini navigateur de donnees]] · **Cours :** [[24 - Asynchronisme, ressources et API]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
use serde::Deserialize;
#[derive(Deserialize,Clone)]struct Todo{ id:u32,title:String }
async fn charger()->Result<Vec<Todo>,String>{
 reqwest::get("https://jsonplaceholder.typicode.com/todos?_limit=10").await.map_err(|e|e.to_string())?
  .error_for_status().map_err(|e|e.to_string())?.json::<Vec<Todo>>().await.map_err(|e|e.to_string())
}
fn main(){dioxus::launch(App);}
#[component]fn App()->Element{
 let mut filtre=use_signal(String::new);
 let res=use_resource(||async{charger().await});
 rsx!{input{placeholder:"Filtrer",value:"{filtre}",oninput:move |e|filtre.set(e.value())}
 match &*res.read(){
  None=>rsx!{p{"Chargement..."}},
  Some(Err(e))=>rsx!{p{"Erreur réseau : {e}"}},
  Some(Ok(l))=>{let f=filtre().to_lowercase();let v=l.iter().filter(|t|t.title.to_lowercase().contains(&f)).collect::<Vec<_>>();
    rsx!{if v.is_empty(){p{"Aucun résultat"}}else{ul{for t in v{li{key:"{t.id}","{t.title}"}}}}}}
  }
 }}
}
// Ajouter serde derive et reqwest json au Cargo.toml.
```

## Explication
Le filtrage intervient sur les données déjà chargées ; il n’engendre pas de requête à chaque saisie.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **Recherche insensible à la casse ; liste vide distincte d’erreur ; pas de panique réseau.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
