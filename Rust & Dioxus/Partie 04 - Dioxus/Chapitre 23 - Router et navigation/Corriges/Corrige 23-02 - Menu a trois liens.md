# Corrigé — TP 23-02 : Menu a trois liens

**Énoncé :** [[TP 23-02 - Menu a trois liens]] · **Cours :** [[23 - Router, navigation et layouts]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
#[derive(Clone,Debug,PartialEq,Routable)]enum Route{#[route("/")]Accueil,#[route("/cours")]Cours,#[route("/profil")]Profil}
fn main(){dioxus::launch(||rsx!{nav{Link{to:Route::Accueil,"Accueil"}" | "Link{to:Route::Cours,"Cours"}" | "Link{to:Route::Profil,"Profil"}}Router::<Route>{}});}
#[component]fn Accueil()->Element{rsx!{h1{"Accueil"}}}
#[component]fn Cours()->Element{rsx!{h1{"Cours"}}}
#[component]fn Profil()->Element{rsx!{h1{"Profil"}}}
```

## Explication
Le menu reste affiché au-dessus du Router ; les liens internes sont typés.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **Chacune des trois destinations s’ouvre et permet le retour.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
