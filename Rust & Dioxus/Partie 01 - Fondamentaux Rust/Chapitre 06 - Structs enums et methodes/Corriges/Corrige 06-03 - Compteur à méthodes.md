# Corrigé — TP 06-03 : Compteur à méthodes

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
struct Compteur { valeur: i32 }
impl Compteur {
    fn nouveau() -> Self { Self { valeur: 0 } }
    fn incrementer(&mut self) { self.valeur += 1; }
    fn lire(&self) -> i32 { self.valeur }
}
fn main() { let mut c = Compteur::nouveau(); c.incrementer(); c.incrementer(); println!("{}", c.lire()); }
```

## Explication
`&mut self` sert aux modifications et `&self` à la lecture.

## Vérification
Deux incréments depuis 0 donnent 2.

**Exercice supplémentaire :** Ajouter une méthode `reinitialiser`.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 06-03 - Compteur à méthodes]].
