# Corrige 10-02 - Valeur de repli

**Exercice :** [[TP 10-02 - Valeur de repli]] · Lire après avoir essayé.

## Solution de référence
```rust
fn tarif(prix: Option<u32>) -> u32 { prix.unwrap_or(0) }
fn main() { assert_eq!(tarif(Some(20)), 20); assert_eq!(tarif(None), 0); }
```

## Raisonnement
On renvoie une variante explicite plutôt qu’une valeur ambiguë. Le test couvre succès et échec.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
