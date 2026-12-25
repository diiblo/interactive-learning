# Corrigé — TP 20-01 : Premiere carte reusable

**Énoncé :** [[TP 20-01 - Premiere carte reusable]] · **Cours :** [[20 - RSX, composants et CSS]]

## Solution de référence — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main() { dioxus::launch(App); }
#[component]
fn Carte(titre: String) -> Element { rsx! { article { h2 { "{titre}" } } } }
#[component]
fn App() -> Element { rsx! { main { Carte { titre: "Rust" } Carte { titre: "Dioxus" } } } }
```

## Comprendre la solution
- Identifier la description RSX, les variables Rust et l'action éventuellement déclenchée.
- Comparer l'implémentation aux critères : **Une seule définition de Carte, deux rendus distincts.**
- La solution n'est pas unique. Proposer une variante en changeant un détail sans casser le comportement.

## Vérification
Lancer `cargo check`, puis `dx serve`. Si une erreur survient, copier le message complet et chercher le symbole ou le fichier indiqué. Les exemples n'ont pas été compilés automatiquement lors de la génération de la formation.

## Pour aller plus loin
Ajouter un cas limite ou un test manuel, puis expliquer ce que tu observerais avec une autre valeur.

**Retour :** [[20 - Index des TP]].
