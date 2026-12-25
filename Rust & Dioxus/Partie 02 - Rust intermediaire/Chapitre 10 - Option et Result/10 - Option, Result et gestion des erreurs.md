# Chapitre 10 — Option, Result et gestion des erreurs

> [!abstract] Objectif
> Concevoir des fonctions qui rendent explicites l'absence de valeur et l'échec possible d'une opération, sans masquer les erreurs.

**Prérequis :** [[09 - Traits, generiques et polymorphisme]] · **Suite :** [[11 - Modules, crates et organisation du code]]

## 1. Pourquoi ne pas retourner une valeur arbitraire ?
Lorsque la recherche d'un élément échoue, retourner `0` est ambigu : `0` peut être une vraie valeur. Rust modélise ce cas avec `Option<T>` : `Some(valeur)` ou `None`.

```rust
fn trouver(nombres: &[i32], cible: i32) -> Option<usize> {
    nombres.iter().position(|&x| x == cible)
}
fn main() {
    println!("{:?}", trouver(&[4, 8, 15], 8)); // Some(1)
    println!("{:?}", trouver(&[4, 8, 15], 7)); // None
}
```

**Prédiction :** que vaudrait `trouver(&[], 3)` ? Vérifie avant de lire la suite.

## 2. Examiner une option

```rust
let prix: Option<u32> = Some(12);
match prix {
    Some(montant) => println!("{montant} euros"),
    None => println!("Prix inconnu"),
}
```

`if let` est pratique lorsqu'un seul cas t'intéresse ; `unwrap_or` fournit une valeur de repli ; `map` transforme le contenu éventuel. Préfère `match` lorsqu'il faut expliquer les deux chemins.

## 3. Une opération qui peut échouer : Result
`Result<T, E>` distingue `Ok(valeur)` et `Err(erreur)`. Une saisie textuelle peut ne pas être un entier.

```rust
fn lire_age(texte: &str) -> Result<u8, String> {
    let age = texte.trim().parse::<u8>().map_err(|_| "Âge non entier".to_owned())?;
    if age > 120 { return Err("Âge hors plage".to_owned()); }
    Ok(age)
}
fn main() {
    for s in ["28", "abc", "240"] { println!("{s}: {:?}", lire_age(s)); }
}
```

`?` retourne immédiatement l'erreur de la fonction courante. Il ne « supprime » pas l'erreur. Il est généralement utilisable lorsque le type de retour supporte cette propagation.

## 4. Erreurs récupérables et paniques
Une erreur de fichier absent est normalement récupérable (`Result`). Une violation d'invariant peut provoquer `panic!` ; ce n'est pas un mécanisme habituel de validation utilisateur. `unwrap()` panique en cas de `None` ou `Err` : à éviter sur une entrée externe.

```rust
use std::fs;
fn charger(chemin: &str) -> std::io::Result<String> {
    fs::read_to_string(chemin)
}
```

## 5. Erreurs personnalisées

```rust
#[derive(Debug, PartialEq)]
enum ErreurSolde { MontantNul, FondsInsuffisants }
fn retirer(solde: u32, montant: u32) -> Result<u32, ErreurSolde> {
    if montant == 0 { return Err(ErreurSolde::MontantNul); }
    solde.checked_sub(montant).ok_or(ErreurSolde::FondsInsuffisants)
}
```

Distingue **message utilisateur** et **type d'erreur métier**. Une erreur typée se teste et se traite plus facilement.

## 6. Stratégie de débogage
1. Reproduis le cas minimal ; 2. lis le type de retour ; 3. traite explicitement `None` et `Err` ; 4. teste les frontières ; 5. n'utilise `expect` que pour un invariant justifié.

## Synthèse
- `Option` = présence ou absence ; `Result` = succès ou échec.
- `?` propage une erreur ; `map_err` la transforme.
- `match`, `if let`, `unwrap_or` et `map` aident à choisir le niveau de traitement.
- Une application robuste ne panique pas pour une mauvaise saisie ordinaire.

**À faire :** [[10 - Index des TP]] → [[QCM Chapitre 10]] → [[Correspondances Chapitre 10]].

**Références :** [The Rust Book — Error Handling](https://doc.rust-lang.org/book/ch09-00-error-handling.html).
