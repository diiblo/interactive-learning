# Corrigé — TP 22-06 : Mini tableau de bord

**Énoncé :** [[TP 22-06 - Mini tableau de bord]] · **Cours :** [[22 - Signals, hooks et etat partage]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main(){dioxus::launch(App);}
#[component] fn App()->Element{
 let mut t=use_signal(|| vec![("Cours",false),("TP",true),("QCM",false)]);
 let terminees=use_memo(move ||t.read().iter().filter(|(_,ok)|*ok).count());
 rsx!{h2{"Total : {t.read().len()} | Terminées : {terminees}"}
  for i in 0..t.read().len(){button{key:"{i}",onclick:move |_|{let mut liste=t.write(); liste[i].1=!liste[i].1;},
     "{t.read()[i].0} : {t.read()[i].1}"}}}
}
```

## Explication
L’accès mutable est concentré dans un bloc pour éviter le conflit entre un emprunt en écriture et un emprunt en lecture.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **Trois tâches présentes ; cocher/décocher change les indicateurs sans rechargement.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
