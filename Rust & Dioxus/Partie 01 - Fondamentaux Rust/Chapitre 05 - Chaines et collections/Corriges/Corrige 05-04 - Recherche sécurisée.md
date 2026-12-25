# Corrigé — TP 05-04 : Recherche sécurisée

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
fn lire(valeurs: &[i32], index: usize) -> Option<i32> {
    valeurs.get(index).copied()
}
fn main() {
    println!("{:?}", lire(&[10,20], 1));
    println!("{:?}", lire(&[10,20], 5));
}
```

## Explication
`get` ne provoque pas de panic ; `copied()` copie l’entier contenu dans `Some(&i32)`.

## Vérification
Indice 1 de `[10,20]` => `Some(20)` ; indice 5 => `None`.

**Exercice supplémentaire :** Afficher un message clair avec `match` sur le résultat.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 05-04 - Recherche sécurisée]].
