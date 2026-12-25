# Corrige 12-06 - Importer des valeurs valides

**Exercice :** [[TP 12-06 - Importer des valeurs valides]] · Lire après avoir essayé.

## Solution de référence
```rust
fn positifs(xs: &[&str]) -> Result<Vec<i32>, std::num::ParseIntError> {
 xs.iter().map(|s| s.trim().parse::<i32>())
   .collect::<Result<Vec<_>,_>>()
   .map(|ns| ns.into_iter().filter(|n| *n > 0).collect())
}
fn main() { assert_eq!(positifs(&["2","-1","5"]).unwrap(),vec![2,5]); assert!(positifs(&["2","non"]).is_err()); }
```

## Raisonnement
L’itérateur transforme ou filtre les éléments sans modifier involontairement la collection d’entrée. Le test couvre le résultat.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
