# Corrige 12-04 - Compter des mots

**Exercice :** [[TP 12-04 - Compter des mots]] · Lire après avoir essayé.

## Solution de référence
```rust
fn compter(s: &str) -> usize { s.split_whitespace().count() }
fn main() { assert_eq!(compter("  Rust   est  sûr "),3); assert_eq!(compter(""),0); }
```

## Raisonnement
L’itérateur transforme ou filtre les éléments sans modifier involontairement la collection d’entrée. Le test couvre le résultat.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
