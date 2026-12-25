# Corrigé — TP 19-05 : Diagnostic et correction

**Énoncé :** [[TP 19-05 - Diagnostic et correction]] · **Cours :** [[19 - Introduction a Dioxus et CLI]]

## Solution de référence — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main() { dioxus::launch(App); }
#[component]
fn App() -> Element {
    rsx! { main { h1 { "Syntaxe corrigée" } p { "Les accolades et guillemets sont équilibrés." } } }
}
```

## Comprendre la solution
- Identifier la description RSX, les variables Rust et l'action éventuellement déclenchée.
- Comparer l'implémentation aux critères : **`cargo check` réussit et l’erreur est expliquée.**
- La solution n'est pas unique. Proposer une variante en changeant un détail sans casser le comportement.

## Vérification
Lancer `cargo check`, puis `dx serve`. Si une erreur survient, copier le message complet et chercher le symbole ou le fichier indiqué. Les exemples n'ont pas été compilés automatiquement lors de la génération de la formation.

## Pour aller plus loin
Ajouter un cas limite ou un test manuel, puis expliquer ce que tu observerais avec une autre valeur.

**Retour :** [[19 - Index des TP]].
