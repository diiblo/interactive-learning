# Corrigé — TP 04-06 : Refactorisation du distributeur

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
fn peut_retirer(solde: i64, montant: i64) -> bool { montant > 0 && montant <= solde }
fn nouveau_solde(solde: i64, montant: i64) -> i64 {
    if peut_retirer(solde, montant) { solde - montant } else { solde }
}
fn main() {
    assert_eq!(nouveau_solde(100, 20), 80);
    assert_eq!(nouveau_solde(100, 120), 100);
    assert_eq!(nouveau_solde(100, -5), 100);
    println!("Contrôles réussis");
}
```

## Explication
La validation et le calcul sont séparés, ce qui facilite les tests.

## Vérification
Un retrait de 20 sur 100 laisse 80 ; retrait de 120 ou -5 refusé.

**Exercice supplémentaire :** Rebrancher ces fonctions dans le menu interactif du chapitre 03.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 04-06 - Refactorisation du distributeur]].
