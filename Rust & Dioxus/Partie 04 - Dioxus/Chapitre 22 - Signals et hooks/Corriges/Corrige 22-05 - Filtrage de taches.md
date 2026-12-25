# Corrigé — TP 22-05 : Filtrage de taches

**Énoncé :** [[TP 22-05 - Filtrage de taches]] · **Cours :** [[22 - Signals, hooks et etat partage]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main(){dioxus::launch(App);}
#[component] fn App()->Element{
 let mut filtre=use_signal(String::new);
 let taches=vec!["Lire Rust".to_string(),"Tester Dioxus".to_string(),"Réviser Rust".to_string()];
 let visibles=use_memo(move || {let needle=filtre().to_lowercase();
     taches.iter().filter(|t|t.to_lowercase().contains(&needle)).cloned().collect::<Vec<_>>()});
 rsx!{input{value:"{filtre}",oninput:move |e|filtre.set(e.value())}
  p{"Résultats : {visibles.read().len()}"}
  ul{for (i,t) in visibles.read().iter().enumerate(){li{key:"{i}","{t}"}}}}
}
```

## Explication
Un mémo dérive la liste depuis l’entrée ; pas besoin d’un second Signal de résultats.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **La recherche est insensible à la casse ; le compteur correspond au filtre.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
