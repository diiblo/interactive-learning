# Corrigé — TP 05-05 : Comptage de votes

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
use std::collections::HashMap;
fn main() {
    let votes = ["oui", "non", "oui", "abstention", "oui"];
    let mut compte = HashMap::new();
    for vote in votes { *compte.entry(vote).or_insert(0usize) += 1; }
    for choix in ["oui", "non", "abstention"] {
        println!("{choix}: {}", compte.get(choix).copied().unwrap_or(0));
    }
}
```

## Explication
`entry` initialise un compteur à zéro si la clé est absente.

## Vérification
Oui = 3, non = 1, abstention = 1.

**Exercice supplémentaire :** Créer une fonction qui détermine le vote majoritaire.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 05-05 - Comptage de votes]].
