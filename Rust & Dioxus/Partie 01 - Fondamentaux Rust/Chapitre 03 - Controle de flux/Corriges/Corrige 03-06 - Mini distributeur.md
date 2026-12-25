# Corrigé — TP 03-06 : Mini distributeur

> [!success] Solution de référence
> Cette solution n'est pas la seule possible. Comparez la logique, pas seulement les caractères.

## Code de référence

```rust
use std::io;
fn main() {
    let mut solde = 100;
    loop {
        println!("1 Consulter | 2 Retirer 20 | 3 Quitter");
        let mut s = String::new();
        io::stdin().read_line(&mut s).expect("Lecture impossible");
        match s.trim() {
            "1" => println!("Solde : {solde}"),
            "2" => {
                if solde >= 20 { solde -= 20; println!("Retrait effectué"); }
                else { println!("Solde insuffisant"); }
            }
            "3" => break,
            _ => println!("Choix invalide"),
        }
    }
}
```

## Pourquoi cela fonctionne
Des retraits répétés ne rendent jamais le solde négatif ; le menu se termine avec 3. La solution mobilise les notions du chapitre 03. Lisez le code instruction par instruction et identifiez les valeurs calculées ou les branches exécutées.

## Autocontrôle
- [ ] Je sais expliquer chaque instruction.
- [ ] Je peux réécrire la solution sans regarder.
- [ ] Je peux adapter le programme à un autre exemple.

**Recommencer :** [[TP 03-06 - Mini distributeur]].
