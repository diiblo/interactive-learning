# Corrigé — TP 23-04 : Titre selon ID

**Énoncé :** [[TP 23-04 - Titre selon ID]] · **Cours :** [[23 - Router, navigation et layouts]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
#[derive(Clone,Debug,PartialEq,Routable)]enum Route{#[route("/")]Accueil,#[route("/notes/:id")]Note{id:u32}}
fn titre(id:u32)->Option<&'static str>{match id{1=>Some("Ownership"),2=>Some("Signals"),_=>None}}
fn main(){dioxus::launch(||rsx!{Router::<Route>{}});}
#[component]fn Accueil()->Element{rsx!{Link{to:Route::Note{id:1},"Lire"}}}
#[component]fn Note(id:u32)->Element{rsx!{match titre(id){Some(t)=>rsx!{h1{"{t}"}},None=>rsx!{p{"Note introuvable"}}}}}
#[test]fn absence(){assert!(titre(99).is_none());}
```

## Explication
Le résultat `Option` reflète le cas absent ; la règle métier est testable sans UI.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **`/notes/99` affiche une absence contrôlée.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
