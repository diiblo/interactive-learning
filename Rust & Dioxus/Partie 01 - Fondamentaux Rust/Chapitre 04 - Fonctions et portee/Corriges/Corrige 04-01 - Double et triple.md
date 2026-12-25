# Corrigé — TP 04-01 : Double et triple

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
fn double(x: i32) -> i32 { x * 2 }
fn triple(x: i32) -> i32 { x * 3 }
fn main() { println!("{} {}", double(7), triple(7)); }
```

## Explication
Les fonctions reçoivent un entier et renvoient une nouvelle valeur.

## Vérification
Afficher 14 et 21 ; ne pas dupliquer le calcul dans `main`.

**Exercice supplémentaire :** Ajouter une fonction `quadruple` composée avec `double`.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 04-01 - Double et triple]].
