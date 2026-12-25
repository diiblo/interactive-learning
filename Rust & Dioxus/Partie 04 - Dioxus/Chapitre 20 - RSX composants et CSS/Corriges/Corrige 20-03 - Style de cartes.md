# Corrigé — TP 20-03 : Style de cartes

**Énoncé :** [[TP 20-03 - Style de cartes]] · **Cours :** [[20 - RSX, composants et CSS]]

## Solution de référence — `src/main.rs`

```rust
use dioxus::prelude::*;
static MAIN_CSS: Asset = asset!("/assets/main.css");
fn main() { dioxus::launch(App); }
#[component]
fn App() -> Element { rsx! { document::Stylesheet { href: MAIN_CSS } article { class: "carte", h2 { "Rust" } p { "Cours stylisé" } } } }
// Ajouter dans assets/main.css : .carte { padding: 1rem; border: 1px solid #ddd; border-radius: 12px; }
```

## Note sur les styles

Si le code utilise `asset!("/assets/main.css")`, crée le fichier CSS mentionné dans le commentaire du code avant de lancer l’application.

## Comprendre la solution
- Identifier la description RSX, les variables Rust et l'action éventuellement déclenchée.
- Comparer l'implémentation aux critères : **Style appliqué sans écrire du CSS directement dans chaque composant.**
- La solution n'est pas unique. Proposer une variante en changeant un détail sans casser le comportement.

## Vérification
Lancer `cargo check`, puis `dx serve`. Si une erreur survient, copier le message complet et chercher le symbole ou le fichier indiqué. Les exemples n'ont pas été compilés automatiquement lors de la génération de la formation.

## Pour aller plus loin
Ajouter un cas limite ou un test manuel, puis expliquer ce que tu observerais avec une autre valeur.

**Retour :** [[20 - Index des TP]].
