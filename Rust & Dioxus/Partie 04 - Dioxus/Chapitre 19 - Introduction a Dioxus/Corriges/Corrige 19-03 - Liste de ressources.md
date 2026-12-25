# Corrigé — TP 19-03 : Liste de ressources

**Énoncé :** [[TP 19-03 - Liste de ressources]] · **Cours :** [[19 - Introduction a Dioxus et CLI]]

## Solution de référence — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main() { dioxus::launch(App); }
#[component]
fn App() -> Element {
    let ressources = ["The Rust Book", "Rust by Example", "Dioxus Learn", "Cargo Book"];
    rsx! { section { h1 { "Ressources" } ul { for ressource in ressources { li { "{ressource}" } } } } }
}
```

## Comprendre la solution
- Identifier la description RSX, les variables Rust et l'action éventuellement déclenchée.
- Comparer l'implémentation aux critères : **Modifier le tableau modifie la liste sans ajouter de lignes RSX.**
- La solution n'est pas unique. Proposer une variante en changeant un détail sans casser le comportement.

## Vérification
Lancer `cargo check`, puis `dx serve`. Si une erreur survient, copier le message complet et chercher le symbole ou le fichier indiqué. Les exemples n'ont pas été compilés automatiquement lors de la génération de la formation.

## Pour aller plus loin
Ajouter un cas limite ou un test manuel, puis expliquer ce que tu observerais avec une autre valeur.

**Retour :** [[19 - Index des TP]].
