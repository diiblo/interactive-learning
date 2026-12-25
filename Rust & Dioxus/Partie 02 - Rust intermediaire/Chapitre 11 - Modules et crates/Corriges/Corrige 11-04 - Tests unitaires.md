# Corrige 11-04 - Tests unitaires

**Exercice :** [[TP 11-04 - Tests unitaires]] · Lire après avoir essayé.

## Solution de référence
```rust
pub fn est_pair(n: i32) -> bool { n % 2 == 0 }
#[cfg(test)] mod tests {
 use super::*;
 #[test] fn pair() { assert!(est_pair(8)); }
 #[test] fn impair() { assert!(!est_pair(7)); }
}
fn main() { assert!(est_pair(2)); }
```

## Raisonnement
Le chemin de module et la visibilité rendent l’interface explicite. Les assertions servent à vérifier l’invariant.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
