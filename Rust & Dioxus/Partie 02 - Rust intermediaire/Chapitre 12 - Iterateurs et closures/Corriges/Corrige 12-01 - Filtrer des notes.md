# Corrige 12-01 - Filtrer des notes

**Exercice :** [[TP 12-01 - Filtrer des notes]] · Lire après avoir essayé.

## Solution de référence
```rust
fn admises(notes: &[i32]) -> Vec<i32> { notes.iter().copied().filter(|&n| n >= 10).collect() }
fn main() { assert_eq!(admises(&[8,12,9,15]), vec![12,15]); }
```

## Raisonnement
L’itérateur transforme ou filtre les éléments sans modifier involontairement la collection d’entrée. Le test couvre le résultat.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
