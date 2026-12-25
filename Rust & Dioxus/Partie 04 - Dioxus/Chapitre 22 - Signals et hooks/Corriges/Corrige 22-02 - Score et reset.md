# Corrigé — TP 22-02 : Score et reset

**Énoncé :** [[TP 22-02 - Score et reset]] · **Cours :** [[22 - Signals, hooks et etat partage]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main(){dioxus::launch(App);}
#[component] fn App()->Element{
 let mut score=use_signal(||0);
 rsx!{p{"Score : {score}"} button{onclick:move |_|score+=10,"+10"} button{onclick:move |_|score.set(0),"Reset"}}
}
```

## Explication
`set` remplace l’état ; `+=` réalise une mise à jour sur un entier.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **Après trois clics +10 : 30 ; après reset : 0.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
