# Corrigé — TP 23-06 : Carnet multipage

**Énoncé :** [[TP 23-06 - Carnet multipage]] · **Cours :** [[23 - Router, navigation et layouts]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
#[derive(Clone,Debug,PartialEq,Routable)]enum Route{#[route("/")]Accueil,#[route("/notes/:id")]Note{id:u32},#[route("/aide")]Aide}
fn main(){dioxus::launch(||rsx!{Router::<Route>{}});}
#[component]fn Accueil()->Element{rsx!{h1{"Carnet"}Link{to:Route::Note{id:1},"Rust"} " | " Link{to:Route::Note{id:2},"Dioxus"} " | " Link{to:Route::Aide,"Aide"}}}
#[component]fn Note(id:u32)->Element{let contenu=match id{1=>Some("Ownership"),2=>Some("Router"),_=>None};rsx!{h2{"Note {id}"}p{"{contenu.unwrap_or("Introuvable")}"}Link{to:Route::Accueil,"Retour"}}}
#[component]fn Aide()->Element{rsx!{h2{"Aide"}Link{to:Route::Accueil,"Accueil"}}}
```

## Explication
La valeur métier peut être absente, mais son affichage reste contrôlé avec `unwrap_or` sur `Option` (sans panic).

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **Liens typés, URL directe fonctionnelle, aucun `unwrap()` sur l’ID métier.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
