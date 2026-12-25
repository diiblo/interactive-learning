# Corrigé — TP 21-06 : Mini calculatrice

**Énoncé :** [[TP 21-06 - Mini calculatrice]] · **Cours :** [[21 - Evenements et formulaires]]

## Solution de référence — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main() { dioxus::launch(App); }
#[component]
fn App() -> Element {
    let mut gauche = use_signal(String::new);
    let mut droite = use_signal(String::new);
    let mut resultat = use_signal(String::new);
    rsx! { main { input { placeholder: "A", value: "{gauche}", oninput: move |e| gauche.set(e.value()) }
       input { placeholder: "B", value: "{droite}", oninput: move |e| droite.set(e.value()) }
       button { onclick: move |_| resultat.set(calcul(&gauche.read(), &droite.read(), true)), "Additionner" }
       button { onclick: move |_| resultat.set(calcul(&gauche.read(), &droite.read(), false)), "Soustraire" }
       p { "{resultat}" } } }
}
fn calcul(a: &str, b: &str, addition: bool) -> String {
    match (a.trim().parse::<f64>(), b.trim().parse::<f64>()) {
        (Ok(a), Ok(b)) => if addition { (a+b).to_string() } else { (a-b).to_string() },
        _ => "Saisie invalide".into(),
    }
}
```

## Comprendre la solution
- Identifier la description RSX, les variables Rust et l'action éventuellement déclenchée.
- Comparer l'implémentation aux critères : **3 et 2 donnent 5 ou 1 ; saisie invalide = erreur, sans panic.**
- La solution n'est pas unique. Proposer une variante en changeant un détail sans casser le comportement.

## Vérification
Lancer `cargo check`, puis `dx serve`. Si une erreur survient, copier le message complet et chercher le symbole ou le fichier indiqué. Les exemples n'ont pas été compilés automatiquement lors de la génération de la formation.

## Pour aller plus loin
Ajouter un cas limite ou un test manuel, puis expliquer ce que tu observerais avec une autre valeur.

**Retour :** [[21 - Index des TP]].
