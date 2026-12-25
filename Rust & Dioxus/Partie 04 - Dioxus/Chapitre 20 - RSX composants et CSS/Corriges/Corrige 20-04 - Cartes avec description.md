# Corrigé — TP 20-04 : Cartes avec description

**Énoncé :** [[TP 20-04 - Cartes avec description]] · **Cours :** [[20 - RSX, composants et CSS]]

## Solution de référence — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main() { dioxus::launch(App); }
#[component]
fn Carte(titre: String, description: String) -> Element {
    rsx! { article { h2 { "{titre}" } p { "{description}" } } }
}
#[component]
fn App() -> Element {
    rsx! { main { Carte { titre: "Rust", description: "Fondamentaux" } Carte { titre: "Dioxus", description: "Interfaces" } } }
}
```

## Comprendre la solution
- Identifier la description RSX, les variables Rust et l'action éventuellement déclenchée.
- Comparer l'implémentation aux critères : **Les cartes ont un titre et un contenu indépendants.**
- La solution n'est pas unique. Proposer une variante en changeant un détail sans casser le comportement.

## Vérification
Lancer `cargo check`, puis `dx serve`. Si une erreur survient, copier le message complet et chercher le symbole ou le fichier indiqué. Les exemples n'ont pas été compilés automatiquement lors de la génération de la formation.

## Pour aller plus loin
Ajouter un cas limite ou un test manuel, puis expliquer ce que tu observerais avec une autre valeur.

**Retour :** [[20 - Index des TP]].
