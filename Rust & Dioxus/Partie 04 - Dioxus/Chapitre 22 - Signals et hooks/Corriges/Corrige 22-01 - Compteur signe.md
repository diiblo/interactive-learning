# Corrigé — TP 22-01 : Compteur signe

**Énoncé :** [[TP 22-01 - Compteur signe]] · **Cours :** [[22 - Signals, hooks et etat partage]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main(){dioxus::launch(App);}
#[component]
fn App()->Element{
 let mut n=use_signal(||0_i32);
 rsx!{h1{"Compteur : {n}"} button{onclick:move |_|n+=1,"+"} button{onclick:move |_|n-=1,"-"}}
}
```

## Explication
`use_signal` garde la valeur entre rendus ; les handlers mutent le Signal et Dioxus actualise les lectures.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **Le compteur commence à 0, accepte des valeurs négatives, et chaque clic actualise la vue.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
