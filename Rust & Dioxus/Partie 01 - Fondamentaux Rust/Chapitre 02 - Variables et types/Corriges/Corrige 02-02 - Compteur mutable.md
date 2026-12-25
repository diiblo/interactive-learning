# Corrigé — TP 02-02 : Compteur mutable

> [!success] Solution de référence
> Cette solution n'est pas la seule possible. Comparez la logique, pas seulement les caractères.

## Code de référence

```rust
fn main() {
    let mut compteur = 0;
    compteur += 5;
    compteur -= 2;
    println!("{compteur}");
}
```

## Pourquoi cela fonctionne
La sortie vaut 3 ; le code utilise `mut` une seule fois. La solution mobilise les notions du chapitre 02. Lisez le code instruction par instruction et identifiez les valeurs calculées ou les branches exécutées.

## Autocontrôle
- [ ] Je sais expliquer chaque instruction.
- [ ] Je peux réécrire la solution sans regarder.
- [ ] Je peux adapter le programme à un autre exemple.

**Recommencer :** [[TP 02-02 - Compteur mutable]].
