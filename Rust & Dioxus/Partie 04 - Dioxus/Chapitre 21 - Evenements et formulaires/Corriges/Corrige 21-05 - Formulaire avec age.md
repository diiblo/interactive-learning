# Corrigé — TP 21-05 : Formulaire avec age

**Énoncé :** [[TP 21-05 - Formulaire avec age]] · **Cours :** [[21 - Evenements et formulaires]]

## Solution de référence — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main() { dioxus::launch(App); }
#[component]
fn App() -> Element {
    let mut nom = use_signal(String::new);
    let mut age = use_signal(String::new);
    let mut retour = use_signal(String::new);
    rsx! { form { onsubmit: move |e| {
        e.prevent_default();
        let nom_valide = !nom.read().trim().is_empty();
        let annee = age.read().trim().parse::<u8>().ok();
        retour.set(match (nom_valide, annee) {
            (true, Some(a)) if (1..=120).contains(&a) => format!("Inscription acceptée : {a} ans"),
            _ => "Nom ou âge invalide".into(),
        });
    }, label { r#for: "nom", "Nom" } input { id: "nom", value: "{nom}", oninput: move |e| nom.set(e.value()) },
       label { r#for: "age", "Âge" } input { id: "age", value: "{age}", oninput: move |e| age.set(e.value()) },
       button { r#type: "submit", "Valider" } } p { "{retour}" } }
}
```

## Comprendre la solution
- Identifier la description RSX, les variables Rust et l'action éventuellement déclenchée.
- Comparer l'implémentation aux critères : **Chaîne non numérique et âge 0 rejetés, saisie valide acceptée.**
- La solution n'est pas unique. Proposer une variante en changeant un détail sans casser le comportement.

## Vérification
Lancer `cargo check`, puis `dx serve`. Si une erreur survient, copier le message complet et chercher le symbole ou le fichier indiqué. Les exemples n'ont pas été compilés automatiquement lors de la génération de la formation.

## Pour aller plus loin
Ajouter un cas limite ou un test manuel, puis expliquer ce que tu observerais avec une autre valeur.

**Retour :** [[21 - Index des TP]].
