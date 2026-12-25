# Corrige 11-02 - Protéger un champ

**Exercice :** [[TP 11-02 - Protéger un champ]] · Lire après avoir essayé.

## Solution de référence
```rust
mod banque {
 pub struct Compte { solde: u64 }
 impl Compte { pub fn nouveau(solde: u64) -> Self { Self { solde } }
 pub fn solde(&self) -> u64 { self.solde } }
}
fn main() { let c = banque::Compte::nouveau(50); assert_eq!(c.solde(), 50); }
```

## Raisonnement
Le chemin de module et la visibilité rendent l’interface explicite. Les assertions servent à vérifier l’invariant.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
