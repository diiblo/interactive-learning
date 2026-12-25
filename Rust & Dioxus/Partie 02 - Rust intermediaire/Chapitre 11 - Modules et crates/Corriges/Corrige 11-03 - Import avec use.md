# Corrige 11-03 - Import avec use

**Exercice :** [[TP 11-03 - Import avec use]] · Lire après avoir essayé.

## Solution de référence
```rust
mod utils { pub mod texte { pub fn normaliser(s: &str) -> String { s.trim().to_lowercase() } } }
use utils::texte::normaliser;
fn main() { assert_eq!(normaliser("  RUST  "), "rust"); }
```

## Raisonnement
Le chemin de module et la visibilité rendent l’interface explicite. Les assertions servent à vérifier l’invariant.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
