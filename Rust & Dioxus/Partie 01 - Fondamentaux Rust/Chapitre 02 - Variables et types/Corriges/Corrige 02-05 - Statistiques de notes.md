# Corrigé — TP 02-05 : Statistiques de notes

> [!success] Solution de référence
> Cette solution n'est pas la seule possible. Comparez la logique, pas seulement les caractères.

## Code de référence

```rust
fn main() {
    let notes = [10, 12, 13, 16];
    let somme: i32 = notes.iter().sum();
    let moyenne = somme / notes.len() as i32;
    println!("Somme : {somme}, moyenne entière : {moyenne}");
}
```

## Pourquoi cela fonctionne
Pour `[10, 12, 13, 16]`, somme 51 et moyenne entière 12. La solution mobilise les notions du chapitre 02. Lisez le code instruction par instruction et identifiez les valeurs calculées ou les branches exécutées.

## Autocontrôle
- [ ] Je sais expliquer chaque instruction.
- [ ] Je peux réécrire la solution sans regarder.
- [ ] Je peux adapter le programme à un autre exemple.

**Recommencer :** [[TP 02-05 - Statistiques de notes]].
