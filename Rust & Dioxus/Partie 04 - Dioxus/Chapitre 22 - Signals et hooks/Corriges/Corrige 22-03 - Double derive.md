# Corrigé — TP 22-03 : Double derive

**Énoncé :** [[TP 22-03 - Double derive]] · **Cours :** [[22 - Signals, hooks et etat partage]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main(){dioxus::launch(App);}
#[component] fn App()->Element{
 let mut texte=use_signal(||"0".to_string());
 let double=use_memo(move || texte().parse::<i32>().ok().map(|n|n*2));
 rsx!{input{value:"{texte}",oninput:move |e|texte.set(e.value())}
  p{ match double(){Some(n)=>format!("Double : {n}"),None=>"Nombre invalide".into()} }}
}
```

## Explication
La valeur dérivée est recalculée quand `texte` change ; `Option` empêche un calcul invalide.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **La saisie 7 donne 14 ; une saisie invalide ne provoque pas de panic.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
