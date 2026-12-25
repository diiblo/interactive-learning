# Corrigé — TP 04-05 : Validateur de note

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
fn valider_note(note: i32) -> bool { (0..=20).contains(&note) }
fn appreciation(note: i32) -> &'static str {
    if !valider_note(note) { "invalide" }
    else if note < 10 { "insuffisant" }
    else if note < 16 { "admis" }
    else { "excellent" }
}
fn main() { for n in [-1, 9, 10, 16, 21] { println!("{n}: {}", appreciation(n)); } }
```

## Explication
Une fonction centralise la validation ; la seconde exprime les règles métier.

## Vérification
Tester -1, 9, 10, 16 et 21, avec classification exacte.

**Exercice supplémentaire :** Ajouter `#[test]` pour les cinq cas limites.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 04-05 - Validateur de note]].
