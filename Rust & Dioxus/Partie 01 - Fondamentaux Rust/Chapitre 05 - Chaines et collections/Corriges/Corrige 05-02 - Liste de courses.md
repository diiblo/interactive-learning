# Corrigé — TP 05-02 : Liste de courses

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
fn main() {
    let mut achats = vec![String::from("pain"), String::from("lait")];
    achats.push(String::from("riz"));
    for produit in &achats { println!("{produit}"); }
}
```

## Explication
`push` ajoute un élément à un vecteur dynamique.

## Vérification
Les 3 produits sont visibles dans l’ordre d’ajout.

**Exercice supplémentaire :** Retirer le lait sans modifier l’ordre restant.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 05-02 - Liste de courses]].
