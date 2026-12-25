# Corrigé — TP 03-02 : Pair ou impair

> [!success] Solution de référence
> Cette solution n'est pas la seule possible. Comparez la logique, pas seulement les caractères.

## Code de référence

```rust
fn main() {
    let n = 7;
    let type_nombre = if n % 2 == 0 { "pair" } else { "impair" };
    println!("{n} est {type_nombre}");
}
```

## Pourquoi cela fonctionne
7 -> impair ; 8 -> pair ; la variable reçoit directement le résultat du `if`. La solution mobilise les notions du chapitre 03. Lisez le code instruction par instruction et identifiez les valeurs calculées ou les branches exécutées.

## Autocontrôle
- [ ] Je sais expliquer chaque instruction.
- [ ] Je peux réécrire la solution sans regarder.
- [ ] Je peux adapter le programme à un autre exemple.

**Recommencer :** [[TP 03-02 - Pair ou impair]].
