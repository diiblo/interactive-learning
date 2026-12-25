# Corrigé — TP 20-06 : Bibliotheque en composants

**Énoncé :** [[TP 20-06 - Bibliotheque en composants]] · **Cours :** [[20 - RSX, composants et CSS]]

## Solution de référence — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main() { dioxus::launch(App); }
#[component]
fn EnTete() -> Element { rsx! { header { h1 { "Bibliothèque" } } } }
#[component]
fn Carte(titre: String) -> Element { rsx! { article { h2 { "{titre}" } } } }
#[component]
fn PiedDePage() -> Element { rsx! { footer { "Formation Rust & Dioxus" } } }
#[component]
fn App() -> Element { rsx! { EnTete {} main { Carte { titre: "Rust" } Carte { titre: "Dioxus" } } PiedDePage {} } }
```

## Comprendre la solution
- Identifier la description RSX, les variables Rust et l'action éventuellement déclenchée.
- Comparer l'implémentation aux critères : **Trois composants réutilisables et une page assemblée.**
- La solution n'est pas unique. Proposer une variante en changeant un détail sans casser le comportement.

## Vérification
Lancer `cargo check`, puis `dx serve`. Si une erreur survient, copier le message complet et chercher le symbole ou le fichier indiqué. Les exemples n'ont pas été compilés automatiquement lors de la génération de la formation.

## Pour aller plus loin
Ajouter un cas limite ou un test manuel, puis expliquer ce que tu observerais avec une autre valeur.

**Retour :** [[20 - Index des TP]].
