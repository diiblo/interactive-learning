# Corrigé — TP 20-05 : Grille responsive

**Énoncé :** [[TP 20-05 - Grille responsive]] · **Cours :** [[20 - RSX, composants et CSS]]

## Solution de référence — `src/main.rs`

```rust
use dioxus::prelude::*;
static CSS: Asset = asset!("/assets/main.css");
fn main() { dioxus::launch(App); }
#[component]
fn App() -> Element {
    let items = ["Rust", "Dioxus", "SQL", "Tests"];
    rsx! { document::Stylesheet { href: CSS } main { class: "grille", for item in items { article { class: "carte", h2 { "{item}" } } } } }
}
// assets/main.css : .grille { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:1rem; } .carte {padding:1rem;border:1px solid #bbb;}
```

## Fichier complémentaire — `assets/main.css`

```css
.grille { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:1rem; }
.carte {padding:1rem;border:1px solid #bbb;border-radius:12px;}
```

## Comprendre la solution
- Identifier la description RSX, les variables Rust et l'action éventuellement déclenchée.
- Comparer l'implémentation aux critères : **Les cartes passent sur plusieurs colonnes quand la fenêtre grandit.**
- La solution n'est pas unique. Proposer une variante en changeant un détail sans casser le comportement.

## Vérification
Lancer `cargo check`, puis `dx serve`. Si une erreur survient, copier le message complet et chercher le symbole ou le fichier indiqué. Les exemples n'ont pas été compilés automatiquement lors de la génération de la formation.

## Pour aller plus loin
Ajouter un cas limite ou un test manuel, puis expliquer ce que tu observerais avec une autre valeur.

**Retour :** [[20 - Index des TP]].
