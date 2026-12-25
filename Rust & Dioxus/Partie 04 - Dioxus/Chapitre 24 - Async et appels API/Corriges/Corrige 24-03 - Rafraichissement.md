# Corrigé — TP 24-03 : Rafraichissement

**Énoncé :** [[TP 24-03 - Rafraichissement]] · **Cours :** [[24 - Asynchronisme, ressources et API]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main(){dioxus::launch(App);}
#[component]fn App()->Element{
 let mut entree=use_signal(||1_u32);
 let res=use_resource(move ||async move{entree()*10});
 rsx!{button{onclick:move |_|entree+=1,"Changer"}match res(){Some(v)=>rsx!{p{"Résultat : {v}"}},None=>rsx!{p{"Chargement"}}}}
}
```

## Explication
La future lit `entree()` ; la ressource suit automatiquement cette dépendance.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **Chaque clic incrémente la valeur d’entrée et le résultat suit.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
