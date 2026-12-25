# Corrigé — TP 05-03 : Analyse de phrase

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
fn statistiques(s: &str) -> (usize, usize) {
    (s.split_whitespace().count(), s.chars().count())
}
fn main() { let (m, c) = statistiques("été très doux"); println!("{m} mots, {c} caractères"); }
```

## Explication
`split_whitespace` ignore les espaces répétés ; `chars` compte les caractères scalaires Unicode.

## Vérification
Pour `"été très doux"` : 3 mots et 13 caractères, espaces compris.

**Exercice supplémentaire :** Comparer `len()` et `chars().count()` sur `été`.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 05-03 - Analyse de phrase]].
