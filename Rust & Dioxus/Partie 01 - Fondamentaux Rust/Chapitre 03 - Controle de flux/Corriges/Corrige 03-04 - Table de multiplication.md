# Corrigé — TP 03-04 : Table de multiplication

> [!success] Solution de référence
> Cette solution n'est pas la seule possible. Comparez la logique, pas seulement les caractères.

## Code de référence

```rust
fn main() {
    let nombre = 7;
    for facteur in 1..=10 {
        println!("{nombre} x {facteur} = {}", nombre * facteur);
    }
}
```

## Pourquoi cela fonctionne
Dix lignes ; pour 7, dernière ligne `7 x 10 = 70`. La solution mobilise les notions du chapitre 03. Lisez le code instruction par instruction et identifiez les valeurs calculées ou les branches exécutées.

## Autocontrôle
- [ ] Je sais expliquer chaque instruction.
- [ ] Je peux réécrire la solution sans regarder.
- [ ] Je peux adapter le programme à un autre exemple.

**Recommencer :** [[TP 03-04 - Table de multiplication]].
