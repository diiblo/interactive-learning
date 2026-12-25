# Corrige 10-01 - Rechercher une position

**Exercice :** [[TP 10-01 - Rechercher une position]] · Lire après avoir essayé.

## Solution de référence
```rust
fn position(v: &[i32], cible: i32) -> Option<usize> { v.iter().position(|&x| x == cible) }
fn main() { assert_eq!(position(&[8, 9], 8), Some(0)); assert_eq!(position(&[8, 9], 3), None); }
```

## Raisonnement
On renvoie une variante explicite plutôt qu’une valeur ambiguë. Le test couvre succès et échec.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
