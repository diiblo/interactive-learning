# Corrigé — TP 23-05 : Barre de navigation

**Énoncé :** [[TP 23-05 - Barre de navigation]] · **Cours :** [[23 - Router, navigation et layouts]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
#[derive(Clone,Debug,PartialEq,Routable)]enum Route{#[route("/")]Accueil,#[route("/notes")]Notes}
fn main(){dioxus::launch(App);}
#[component]fn App()->Element{rsx!{NavBar{} Router::<Route>{}}}
#[component]fn NavBar()->Element{rsx!{nav{Link{to:Route::Accueil,"Accueil"} " | " Link{to:Route::Notes,"Notes"}}}}
#[component]fn Accueil()->Element{rsx!{h1{"Accueil"}}}
#[component]fn Notes()->Element{rsx!{h1{"Mes notes"}}}
```

## Explication
Le shell évite la duplication ; le chapitre suivant approfondit la récupération de données par page.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **La navigation apparaît partout sans dupliquer le même menu dans chaque page.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
