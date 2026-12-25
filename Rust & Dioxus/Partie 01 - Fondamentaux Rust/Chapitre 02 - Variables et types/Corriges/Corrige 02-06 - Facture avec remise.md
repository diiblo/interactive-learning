# Corrigé — TP 02-06 : Facture avec remise

> [!success] Solution de référence
> Cette solution n'est pas la seule possible. Comparez la logique, pas seulement les caractères.

## Code de référence

```rust
fn main() {
    let prix: u32 = 18;
    let quantite: u32 = 3;
    let remise: u32 = 7;
    let sous_total = prix * quantite;
    let total = sous_total.saturating_sub(remise);
    let livraison_gratuite = total >= 40;
    println!("Sous-total : {sous_total}, total : {total}");
    println!("Livraison gratuite : {livraison_gratuite}");
}
```

## Pourquoi cela fonctionne
Aucune valeur négative ; afficher clairement le booléen et le total. La solution mobilise les notions du chapitre 02. Lisez le code instruction par instruction et identifiez les valeurs calculées ou les branches exécutées.

## Autocontrôle
- [ ] Je sais expliquer chaque instruction.
- [ ] Je peux réécrire la solution sans regarder.
- [ ] Je peux adapter le programme à un autre exemple.

**Recommencer :** [[TP 02-06 - Facture avec remise]].
