# Corrige 12-02 - Transformer avec map

**Exercice :** [[TP 12-02 - Transformer avec map]] · Lire après avoir essayé.

## Solution de référence
```rust
fn doubler(xs: &[i32]) -> Vec<i32> { xs.iter().map(|x| x * 2).collect() }
fn main() { let a=[2,3]; assert_eq!(doubler(&a),vec![4,6]); assert_eq!(a,[2,3]); }
```

## Raisonnement
L’itérateur transforme ou filtre les éléments sans modifier involontairement la collection d’entrée. Le test couvre le résultat.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
