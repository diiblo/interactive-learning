# Corrigé — TP 04-04 : Calcul de facture

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
fn sous_total(prix_centimes: i64, quantite: u32) -> i64 { prix_centimes * i64::from(quantite) }
fn appliquer_remise(total: i64, pourcent: u32) -> i64 {
    total * (100 - i64::from(pourcent.min(100))) / 100
}
fn main() { println!("{}", appliquer_remise(sous_total(500, 3), 10)); }
```

## Explication
Les centimes entiers évitent les imprécisions habituelles des flottants ; la remise est bornée à 100 %.

## Vérification
3 articles à 500 centimes avec 10 % donnent 1350 centimes.

**Exercice supplémentaire :** Écrire deux tests unitaires avec `assert_eq!`.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 04-04 - Calcul de facture]].
