# Corrigé — TP 19-06 : Tableau de bord statique

**Énoncé :** [[TP 19-06 - Tableau de bord statique]] · **Cours :** [[19 - Introduction a Dioxus et CLI]]

## Solution de référence — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main() { dioxus::launch(App); }
#[component]
fn App() -> Element {
    let chapitres = 19;
    let tp = 6;
    let projets = 3;
    rsx! { main { h1 { "Tableau de bord" } ul { li { "Chapitres : {chapitres}" } li { "TP du chapitre : {tp}" } li { "Projets terminés : {projets}" } } p { "Total d'indicateurs : 3" } } }
}
```

## Comprendre la solution
- Identifier la description RSX, les variables Rust et l'action éventuellement déclenchée.
- Comparer l'implémentation aux critères : **Trois valeurs affichées, texte dynamique dérivé des variables.**
- La solution n'est pas unique. Proposer une variante en changeant un détail sans casser le comportement.

## Vérification
Lancer `cargo check`, puis `dx serve`. Si une erreur survient, copier le message complet et chercher le symbole ou le fichier indiqué. Les exemples n'ont pas été compilés automatiquement lors de la génération de la formation.

## Pour aller plus loin
Ajouter un cas limite ou un test manuel, puis expliquer ce que tu observerais avec une autre valeur.

**Retour :** [[19 - Index des TP]].
