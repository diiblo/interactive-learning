# Corrigé — TP 19-04 : Mini page accueil

**Énoncé :** [[TP 19-04 - Mini page accueil]] · **Cours :** [[19 - Introduction a Dioxus et CLI]]

## Solution de référence — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main() { dioxus::launch(App); }
#[component]
fn App() -> Element {
    rsx! { header { h1 { "StudyFlow" } } main { section { h2 { "Cours" } p { "Rust" } } section { h2 { "Projets" } p { "Une application Dioxus" } } } footer { "2026 — Démo pédagogique" } }
}
```

## Comprendre la solution
- Identifier la description RSX, les variables Rust et l'action éventuellement déclenchée.
- Comparer l'implémentation aux critères : **Structure sémantique visible et au moins deux sections.**
- La solution n'est pas unique. Proposer une variante en changeant un détail sans casser le comportement.

## Vérification
Lancer `cargo check`, puis `dx serve`. Si une erreur survient, copier le message complet et chercher le symbole ou le fichier indiqué. Les exemples n'ont pas été compilés automatiquement lors de la génération de la formation.

## Pour aller plus loin
Ajouter un cas limite ou un test manuel, puis expliquer ce que tu observerais avec une autre valeur.

**Retour :** [[19 - Index des TP]].
