# Corrige 12-05 - Somme conditionnelle

**Exercice :** [[TP 12-05 - Somme conditionnelle]] · Lire après avoir essayé.

## Solution de référence
```rust
fn somme_carres_pairs(xs: &[i32]) -> i32 {
 xs.iter().copied().filter(|n| n % 2 == 0).map(|n| n * n).sum()
}
fn main() { assert_eq!(somme_carres_pairs(&[1,2,3,4]),20); assert_eq!(somme_carres_pairs(&[]),0); }
```

## Raisonnement
L’itérateur transforme ou filtre les éléments sans modifier involontairement la collection d’entrée. Le test couvre le résultat.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
