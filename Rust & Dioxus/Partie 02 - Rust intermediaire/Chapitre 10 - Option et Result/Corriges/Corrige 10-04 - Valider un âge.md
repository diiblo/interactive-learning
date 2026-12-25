# Corrige 10-04 - Valider un âge

**Exercice :** [[TP 10-04 - Valider un âge]] · Lire après avoir essayé.

## Solution de référence
```rust
fn age(s: &str) -> Result<u8, String> {
 let n = s.trim().parse::<u8>().map_err(|_| "entier invalide".to_string())?;
 if n > 120 { return Err("hors plage".to_string()); }
 Ok(n)
}
fn main() { assert_eq!(age("0").unwrap(), 0); assert_eq!(age("120").unwrap(), 120); assert!(age("121").is_err()); assert!(age("x").is_err()); }
```

## Raisonnement
On renvoie une variante explicite plutôt qu’une valeur ambiguë. Le test couvre succès et échec.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
