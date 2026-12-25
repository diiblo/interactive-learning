# Corrigé — TP 21-03 : Salutation interactive

**Énoncé :** [[TP 21-03 - Salutation interactive]] · **Cours :** [[21 - Evenements et formulaires]]

## Solution de référence — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main() { dioxus::launch(App); }
#[component]
fn App() -> Element {
    let mut prenom = use_signal(String::new);
    rsx! { label { r#for: "prenom", "Prénom" } input { id: "prenom", value: "{prenom}", oninput: move |e| prenom.set(e.value()) } p { "Bonjour {prenom}" } }
}
```

## Comprendre la solution
- Identifier la description RSX, les variables Rust et l'action éventuellement déclenchée.
- Comparer l'implémentation aux critères : **Le prénom saisi apparaît sans recharger la page.**
- La solution n'est pas unique. Proposer une variante en changeant un détail sans casser le comportement.

## Vérification
Lancer `cargo check`, puis `dx serve`. Si une erreur survient, copier le message complet et chercher le symbole ou le fichier indiqué. Les exemples n'ont pas été compilés automatiquement lors de la génération de la formation.

## Pour aller plus loin
Ajouter un cas limite ou un test manuel, puis expliquer ce que tu observerais avec une autre valeur.

**Retour :** [[21 - Index des TP]].
