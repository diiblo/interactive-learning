# Corrigé — TP 24-02 : Requete declenchee

**Énoncé :** [[TP 24-02 - Requete declenchee]] · **Cours :** [[24 - Asynchronisme, ressources et API]]

> [!important] Correction de référence
> Une solution parmi plusieurs. Compare les comportements avant de comparer les lignes.

## Solution — `src/main.rs`

```rust
use dioxus::prelude::*;
fn main(){dioxus::launch(App);}
#[component]fn App()->Element{
 let mut etat=use_signal(||"Inactif".to_string());
 rsx!{button{onclick:move |_|{etat.set("En cours".into());spawn(async move{etat.set("Traitement terminé".into());});},"Lancer"}p{"{etat}"}}
}
```

## Explication
`spawn` convient à un effet ponctuel ; `use_resource` convient davantage à une donnée dérivée.

## Vérification
1. Contrôler les dépendances de `Cargo.toml` requises par le code.
2. Exécuter `cargo check` puis `dx serve`.
3. Démontrer : **Le statut initial devient `Traitement terminé`, sans bloquer le rendu.**
4. Modifier une petite règle pour prouver que tu as compris la solution.

## Pour aller plus loin
Ajouter une validation, un cas limite ou un affichage d’erreur supplémentaire ; expliquer le choix avec une phrase.
