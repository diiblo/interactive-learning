# Corrigé — TP 24-04 : Decodage JSON

**Énoncé :** [[TP 24-04 - Decodage JSON]] · **Cours :** [[24 - Asynchronisme, ressources et API]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
use serde::Deserialize;
#[derive(Deserialize)]struct Message{title:String}
fn main(){dioxus::launch(App);}
#[component]fn App()->Element{
 let resultat=serde_json::from_str::<Message>(r#"{"title":"Apprendre Rust"}"#)
   .map(|m|m.title).unwrap_or_else(|e|format!("Erreur : {e}"));
 rsx!{p{"{resultat}"}}
}
// Cargo.toml: serde={version="1",features=["derive"]}, serde_json="1"
```

## Explication
`serde_json::from_str` retourne un Result ; l’erreur est transformée en message visible.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **JSON valide décodé ; JSON invalide signalé sans panic.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
