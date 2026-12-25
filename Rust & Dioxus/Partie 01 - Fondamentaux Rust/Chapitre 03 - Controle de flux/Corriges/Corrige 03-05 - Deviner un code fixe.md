# Corrigé — TP 03-05 : Deviner un code fixe

> [!success] Solution de référence
> Cette solution n'est pas la seule possible. Comparez la logique, pas seulement les caractères.

## Code de référence

```rust
use std::io;
fn main() {
    loop {
        println!("Code ?");
        let mut saisie = String::new();
        io::stdin().read_line(&mut saisie).expect("Lecture impossible");
        match saisie.trim().parse::<i32>() {
            Ok(42) => { println!("Bravo !"); break; }
            Ok(_) => println!("Réessayez"),
            Err(_) => println!("Entrez un entier"),
        }
    }
}
```

## Pourquoi cela fonctionne
42 termine la boucle ; 20 et `abc` ne la terminent pas. La solution mobilise les notions du chapitre 03. Lisez le code instruction par instruction et identifiez les valeurs calculées ou les branches exécutées.

## Autocontrôle
- [ ] Je sais expliquer chaque instruction.
- [ ] Je peux réécrire la solution sans regarder.
- [ ] Je peux adapter le programme à un autre exemple.

**Recommencer :** [[TP 03-05 - Deviner un code fixe]].
