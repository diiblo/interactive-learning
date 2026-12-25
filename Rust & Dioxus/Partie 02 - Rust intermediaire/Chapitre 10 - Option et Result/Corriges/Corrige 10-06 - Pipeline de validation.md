# Corrige 10-06 - Pipeline de validation

**Exercice :** [[TP 10-06 - Pipeline de validation]] · Lire après avoir essayé.

## Solution de référence
```rust
fn convertir(xs: &[&str]) -> Result<Vec<i32>, std::num::ParseIntError> {
 xs.iter().map(|s| s.trim().parse::<i32>()).collect()
}
fn main() { assert_eq!(convertir(&["1", " 2 "]).unwrap(), vec![1,2]); assert!(convertir(&["1","x"]).is_err()); assert!(convertir(&[]).unwrap().is_empty()); }
```

## Raisonnement
On renvoie une variante explicite plutôt qu’une valeur ambiguë. Le test couvre succès et échec.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
