# Corrigé — TP 23-03 : Details numeriques

**Énoncé :** [[TP 23-03 - Details numeriques]] · **Cours :** [[23 - Router, navigation et layouts]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
#[derive(Clone,Debug,PartialEq,Routable)]enum Route{#[route("/")]Accueil,#[route("/notes/:id")]Note{id:u32}}
fn main(){dioxus::launch(||rsx!{Router::<Route>{}});}
#[component]fn Accueil()->Element{rsx!{Link{to:Route::Note{id:1},"Note 1"} Link{to:Route::Note{id:2},"Note 2"}}}
#[component]fn Note(id:u32)->Element{rsx!{h1{"Note numéro {id}"} Link{to:Route::Accueil,"Retour"}}}
```

## Explication
Le parseur de route valide la forme de l’identifiant avant le rendu du composant.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **`/notes/2` affiche `2`, un ID non numérique ne doit pas provoquer de panic.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
