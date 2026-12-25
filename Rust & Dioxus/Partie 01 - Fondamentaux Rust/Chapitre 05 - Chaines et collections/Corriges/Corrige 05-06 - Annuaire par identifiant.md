# Corrigé — TP 05-06 : Annuaire par identifiant

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
use std::collections::HashMap;
fn trouver(annuaire: &HashMap<u32, String>, id: u32) -> Option<&str> {
    annuaire.get(&id).map(String::as_str)
}
fn main() {
    let mut annuaire = HashMap::new();
    annuaire.insert(1, String::from("Ada"));
    annuaire.insert(2, String::from("Linus"));
    annuaire.insert(3, String::from("Grace"));
    for id in [2, 9] { println!("{id}: {}", trouver(&annuaire, id).unwrap_or("introuvable")); }
}
```

## Explication
`get` emprunte la valeur ; `map(String::as_str)` évite de la recopier.

## Vérification
Un ID existant affiche le nom ; un ID absent n’entraîne aucune erreur.

**Exercice supplémentaire :** Ajouter la suppression par identifiant et vérifier le résultat.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 05-06 - Annuaire par identifiant]].
