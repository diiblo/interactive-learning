# Corrigé — TP 24-01 : Faux chargement

**Énoncé :** [[TP 24-01 - Faux chargement]] · **Cours :** [[24 - Asynchronisme, ressources et API]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main(){dioxus::launch(App);}
#[component]fn App()->Element{
 let etat=use_resource(||async {"Prêt".to_string()});
 rsx!{match &*etat.read(){None=>rsx!{p{"Chargement..."}},Some(v)=>rsx!{p{"{v}"}}}}
}
```

## Explication
Le `Future` retourne une chaîne sans réseau ; l’interface rend l’attente puis la valeur.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **Avant résultat : Chargement ; après : `Prêt`.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
