# Corrigé — TP 22-04 : Liste reactive

**Énoncé :** [[TP 22-04 - Liste reactive]] · **Cours :** [[22 - Signals, hooks et etat partage]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main(){dioxus::launch(App);}
#[component] fn App()->Element{
 let mut saisie=use_signal(String::new);
 let mut mots=use_signal(Vec::<String>::new);
 rsx!{ input{value:"{saisie}",oninput:move |e|saisie.set(e.value())}
  button{onclick:move |_|{let v=saisie().trim().to_string();if !v.is_empty(){mots.write().push(v);saisie.set(String::new());}},"Ajouter"}
  ul{for (i,mot) in mots.read().iter().enumerate(){li{key:"{i}","{mot}"}}} }
}
```

## Explication
La collection est dans un Signal, `write()` modifie la liste ; les éléments reçoivent une clé.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **Les éléments ajoutés restent affichés ; un champ vide ne produit pas d’entrée.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
