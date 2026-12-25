# Corrigé — TP 06-02 : État de commande

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
enum Etat { EnAttente, Expediee, Livree }
fn libelle(etat: &Etat) -> &'static str {
    match etat { Etat::EnAttente => "en attente", Etat::Expediee => "expédiée", Etat::Livree => "livrée" }
}
fn main() { println!("{}", libelle(&Etat::Expediee)); }
```

## Explication
L’énumération garantit une liste connue d’états.

## Vérification
Chaque variante donne un texte distinct.

**Exercice supplémentaire :** Ajouter `Annulee` et adapter le match.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 06-02 - État de commande]].
