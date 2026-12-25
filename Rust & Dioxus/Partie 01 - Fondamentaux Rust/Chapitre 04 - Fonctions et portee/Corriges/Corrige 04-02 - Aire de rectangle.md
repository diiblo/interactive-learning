# Corrigé — TP 04-02 : Aire de rectangle

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
fn aire(largeur: f64, hauteur: f64) -> f64 { largeur * hauteur }
fn main() { println!("{:.2}", aire(3.5, 2.0)); }
```

## Explication
La dernière expression de `aire` est sa valeur de retour.

## Vérification
Pour 3.5 et 2.0, obtenir 7.00.

**Exercice supplémentaire :** Ajouter une fonction périmètre.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 04-02 - Aire de rectangle]].
