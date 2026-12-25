# Chapitre 11 — Modules, crates et organisation du code

> [!abstract] Objectif
> Découper un programme Rust en modules testables, avec des interfaces publiques explicites et des dépendances maîtrisées.

**Prérequis :** [[10 - Option, Result et gestion des erreurs]] · **Suite :** [[12 - Iterateurs et closures]]

## 1. Distinguer package, crate et module
- **Package** : le projet décrit par `Cargo.toml` ; il contient une ou plusieurs crates selon les règles Cargo.
- **Crate** : unité de compilation ; binaire (`src/main.rs`) ou bibliothèque (`src/lib.rs`).
- **Module** : espace de noms permettant de regrouper des éléments.

```text
carnet/
  Cargo.toml
  src/
    main.rs
    lib.rs
    contact.rs
```

## 2. Écrire une bibliothèque utilisable depuis le binaire

`src/lib.rs` :
```rust
pub mod contact;
```

`src/contact.rs` :
```rust
#[derive(Debug, PartialEq)]
pub struct Contact { pub nom: String }
impl Contact {
    pub fn nouveau(nom: &str) -> Self { Self { nom: nom.to_owned() } }
}
```

`src/main.rs` (si le package Cargo s'appelle `carnet`) :
```rust
use carnet::contact::Contact;
fn main() { println!("{:?}", Contact::nouveau("Lina")); }
```

Le nom du package doit être cohérent avec l'import. Tester avec `cargo run`.

## 3. Visibilité, `pub`, `use` et encapsulation
Les éléments sont privés par défaut. `pub` expose l'élément, mais il faut également que son chemin soit accessible. N'expose pas une structure interne uniquement pour contourner une erreur de compilation. Un champ privé peut être manipulé via des méthodes qui protègent les invariants.

```rust
pub struct Compte { centimes: u64 }
impl Compte {
    pub fn nouveau() -> Self { Self { centimes: 0 } }
    pub fn solde(&self) -> u64 { self.centimes }
    pub fn deposer(&mut self, n: u64) { self.centimes += n; }
}
```

## 4. Crates externes et Cargo
`cargo add serde` ajoute une dépendance ; `cargo check` vérifie rapidement le code ; `cargo fmt` formate ; `cargo clippy` signale des améliorations ; `cargo test` exécute les tests. Une dépendance externe mérite une raison précise (maintenance, risque, surface d'attaque).

## 5. Tests unitaires et intégration

Dans `src/lib.rs` :
```rust
pub fn somme(a: i32, b: i32) -> i32 { a + b }
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn addition() { assert_eq!(somme(2, 3), 5); }
}
```

Un test d'intégration vit dans `tests/` et importe l'API publique de la bibliothèque. `cargo test` exécute les deux catégories.

## 6. Architecture métier simple
Distingue `model` (données), `service` (règles métier), `storage` (fichiers). Le point d'entrée CLI ne devrait pas contenir toutes les règles. Évite néanmoins de multiplier les modules avant que le projet ne l'exige.

## Synthèse
- `mod` déclare un module, `use` facilite l'accès, `pub` contrôle la visibilité.
- `lib.rs` expose du code réutilisable ; `main.rs` reste le point d'entrée d'un binaire.
- Une API publique minimale rend les changements plus sûrs.
- La séparation des règles métier facilite les tests sans entrer par le terminal.

**À faire :** [[11 - Index des TP]] → [[QCM Chapitre 11]] → [[Correspondances Chapitre 11]].

**Références :** [The Rust Book — Packages, Crates, Modules](https://doc.rust-lang.org/book/ch07-00-managing-growing-projects-with-packages-crates-and-modules.html).
