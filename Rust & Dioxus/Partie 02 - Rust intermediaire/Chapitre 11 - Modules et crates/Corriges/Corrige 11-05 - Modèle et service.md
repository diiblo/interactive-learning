# Corrige 11-05 - Modèle et service

**Exercice :** [[TP 11-05 - Modèle et service]] · Lire après avoir essayé.

## Solution de référence
```rust
mod modele { pub struct Produit { pub prix: u32, pub quantite: u32 } }
mod service {
 use super::modele::Produit;
 pub fn total(items: &[Produit]) -> u64 {
  items.iter().map(|p| u64::from(p.prix) * u64::from(p.quantite)).sum()
 }
}
fn main() { let a = [modele::Produit{prix:10,quantite:3},modele::Produit{prix:5,quantite:2}]; assert_eq!(service::total(&a),40); }
```

## Raisonnement
Le chemin de module et la visibilité rendent l’interface explicite. Les assertions servent à vérifier l’invariant.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
