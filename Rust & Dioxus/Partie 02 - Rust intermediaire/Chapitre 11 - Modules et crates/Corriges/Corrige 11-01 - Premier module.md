# Corrige 11-01 - Premier module

**Exercice :** [[TP 11-01 - Premier module]] · Lire après avoir essayé.

## Solution de référence
```rust
mod calcul { pub fn double(n: i32) -> i32 { n * 2 } }
fn main() { assert_eq!(calcul::double(4), 8); }
```

## Raisonnement
Le chemin de module et la visibilité rendent l’interface explicite. Les assertions servent à vérifier l’invariant.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
