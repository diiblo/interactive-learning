# Corrige 12-03 - Closure avec capture

**Exercice :** [[TP 12-03 - Closure avec capture]] · Lire après avoir essayé.

## Solution de référence
```rust
fn garder(xs: &[i32], seuil: i32) -> Vec<i32> {
 let depasse = |x: &i32| *x > seuil;
 xs.iter().copied().filter(depasse).collect()
}
fn main() { assert_eq!(garder(&[3,8,12],7),vec![8,12]); assert_eq!(garder(&[3,8,12],10),vec![12]); }
```

## Raisonnement
L’itérateur transforme ou filtre les éléments sans modifier involontairement la collection d’entrée. Le test couvre le résultat.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
