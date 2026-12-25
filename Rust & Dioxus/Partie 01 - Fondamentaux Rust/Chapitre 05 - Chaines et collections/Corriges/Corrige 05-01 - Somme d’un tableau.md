# Corrigé — TP 05-01 : Somme d’un tableau

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
fn somme(notes: &[i32]) -> i32 { notes.iter().sum() }
fn main() { let valeurs = [2,4,6,8]; println!("{}", somme(&valeurs)); }
```

## Explication
Une slice permet de travailler sur des séquences de tailles différentes.

## Vérification
Afficher 20 ; la fonction accepte aussi un tableau de taille différente.

**Exercice supplémentaire :** Calculer la moyenne, en traitant un tableau vide.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 05-01 - Somme d’un tableau]].
