# Corrigé — TP 02-03 : Conversion de durée

> [!success] Solution de référence
> Cette solution n'est pas la seule possible. Comparez la logique, pas seulement les caractères.

## Code de référence

```rust
fn main() {
    let secondes = 125;
    let minutes = secondes / 60;
    let reste = secondes % 60;
    println!("{minutes} min {reste} s");
}
```

## Pourquoi cela fonctionne
125 donne 2 minutes et 5 secondes. La solution mobilise les notions du chapitre 02. Lisez le code instruction par instruction et identifiez les valeurs calculées ou les branches exécutées.

## Autocontrôle
- [ ] Je sais expliquer chaque instruction.
- [ ] Je peux réécrire la solution sans regarder.
- [ ] Je peux adapter le programme à un autre exemple.

**Recommencer :** [[TP 02-03 - Conversion de durée]].
