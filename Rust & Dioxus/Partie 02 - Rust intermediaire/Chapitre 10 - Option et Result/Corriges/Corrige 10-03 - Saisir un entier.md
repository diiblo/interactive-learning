# Corrige 10-03 - Saisir un entier

**Exercice :** [[TP 10-03 - Saisir un entier]] · Lire après avoir essayé.

## Solution de référence
```rust
fn entier(s: &str) -> Result<i32, std::num::ParseIntError> { s.trim().parse::<i32>() }
fn main() { assert_eq!(entier(" 42 ").unwrap(), 42); assert!(entier("abc").is_err()); }
```

## Raisonnement
On renvoie une variante explicite plutôt qu’une valeur ambiguë. Le test couvre succès et échec.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
