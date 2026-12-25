# Corrigé — TP 06-05 : Panier de commandes

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
struct Article { nom: String, prix_centimes: u32, quantite: u32 }
struct Panier { articles: Vec<Article> }
impl Panier {
    fn total(&self) -> u64 {
        self.articles.iter().map(|a| u64::from(a.prix_centimes) * u64::from(a.quantite)).sum()
    }
}
fn main() {
    let panier = Panier { articles: vec![
        Article { nom: "Stylo".into(), prix_centimes: 150, quantite: 2 },
        Article { nom: "Cahier".into(), prix_centimes: 200, quantite: 3 },
    ]};
    println!("{}", panier.total());
}
```

## Explication
Les méthodes encapsulent les règles de calcul autour des données.

## Vérification
2 produits à 150 et 3 à 200 donnent 900 centimes.

**Exercice supplémentaire :** Ajouter une méthode qui affiche le nom et la quantité de chaque article.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 06-05 - Panier de commandes]].
