# Corrigé — TP 02-04 : Fiche de produit

> [!success] Solution de référence
> Cette solution n'est pas la seule possible. Comparez la logique, pas seulement les caractères.

## Code de référence

```rust
fn main() {
    let produit = ("Stylo", 3_u32, 4_u32);
    let montant = produit.1 * produit.2;
    println!("{} : {montant} euros", produit.0);
}
```

## Pourquoi cela fonctionne
Montant = prix × quantité ; accès correct aux champs du tuple. La solution mobilise les notions du chapitre 02. Lisez le code instruction par instruction et identifiez les valeurs calculées ou les branches exécutées.

## Autocontrôle
- [ ] Je sais expliquer chaque instruction.
- [ ] Je peux réécrire la solution sans regarder.
- [ ] Je peux adapter le programme à un autre exemple.

**Recommencer :** [[TP 02-04 - Fiche de produit]].
