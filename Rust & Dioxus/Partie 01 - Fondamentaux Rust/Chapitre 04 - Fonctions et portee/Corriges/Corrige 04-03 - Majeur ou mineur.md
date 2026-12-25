# Corrigé — TP 04-03 : Majeur ou mineur

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
fn categorie_age(age: u8) -> &'static str {
    if age < 18 { "mineur" } else { "majeur" }
}
fn main() { println!("{}", categorie_age(17)); println!("{}", categorie_age(18)); }
```

## Explication
Les branches de `if` ont le même type de retour.

## Vérification
17 => mineur ; 18 => majeur.

**Exercice supplémentaire :** Ajouter une catégorie `senior` à partir de 65 ans.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 04-03 - Majeur ou mineur]].
