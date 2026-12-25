# Corrige 10-05 - Retrait sécurisé

**Exercice :** [[TP 10-05 - Retrait sécurisé]] · Lire après avoir essayé.

## Solution de référence
```rust
#[derive(Debug, PartialEq)]
enum Erreur { MontantNul, Insuffisant }
fn retirer(solde: u32, montant: u32) -> Result<u32, Erreur> {
 if montant == 0 { return Err(Erreur::MontantNul); }
 solde.checked_sub(montant).ok_or(Erreur::Insuffisant)
}
fn main() { assert_eq!(retirer(100,30), Ok(70)); assert_eq!(retirer(100,0), Err(Erreur::MontantNul)); assert_eq!(retirer(100,200), Err(Erreur::Insuffisant)); }
```

## Raisonnement
On renvoie une variante explicite plutôt qu’une valeur ambiguë. Le test couvre succès et échec.

## Vérification
- Copie ce code dans `src/main.rs` d’un projet Cargo neuf.
- Lance `cargo run` puis `cargo clippy` ; les assertions ne doivent pas échouer.
- Change les entrées et explique les effets avant de comparer.
