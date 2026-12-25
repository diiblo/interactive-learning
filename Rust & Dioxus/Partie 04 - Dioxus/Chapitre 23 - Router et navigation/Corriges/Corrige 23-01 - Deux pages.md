# Corrigé — TP 23-01 : Deux pages

**Énoncé :** [[TP 23-01 - Deux pages]] · **Cours :** [[23 - Router, navigation et layouts]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
#[derive(Clone,Debug,PartialEq,Routable)] enum Route{#[route("/")] Accueil,#[route("/apropos")] Apropos}
fn main(){dioxus::launch(||rsx!{Router::<Route>{}});}
#[component]fn Accueil()->Element{rsx!{h1{"Accueil"}Link{to:Route::Apropos,"À propos"}}}
#[component]fn Apropos()->Element{rsx!{h1{"À propos"}Link{to:Route::Accueil,"Retour"}}}
```

## Explication
`Router::<Route>` rend le composant de la variante trouvée.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **URL `/` et `/apropos` rendent deux vues différentes.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
