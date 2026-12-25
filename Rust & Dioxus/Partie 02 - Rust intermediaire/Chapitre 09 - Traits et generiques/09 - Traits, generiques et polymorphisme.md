# Chapitre 09 — Traits, generiques et polymorphisme

> [!abstract] Objectif
> Comprendre les concepts du chapitre et savoir les appliquer dans du code Rust sans copier le corrigé.

**Prérequis :** [[08 - References, slices et lifetimes]] · **Suite :** [[02 - Programme]]

**Environnement :** `cargo new chapitre_09` ; chaque exemple est autonome dans `src/main.rs` ; utiliser `cargo run`, `cargo test` et `cargo clippy`.

## Problème : dupliquer une fonction pour chaque type
Les génériques permettent d’écrire des fonctions et structures utilisables avec plusieurs types tout en gardant une vérification statique.

```rust
fn premier<T>(elements: &[T]) -> Option<&T> {
    elements.first()
}
fn main() {
    println!("{:?}", premier(&[1, 2, 3]));
    println!("{:?}", premier(&["a", "b"]));
}
```

## Les traits décrivent un comportement
```rust
trait Resume {
    fn resume(&self) -> String;
}
struct Livre { titre: String, pages: u32 }
impl Resume for Livre {
    fn resume(&self) -> String {
        format!("{} ({} pages)", self.titre, self.pages)
    }
}
fn afficher<T: Resume>(valeur: &T) { println!("{}", valeur.resume()); }
fn main() {
    let livre = Livre { titre: "Rust".into(), pages: 120 };
    afficher(&livre);
}
```

## Trait bounds et `where`
```rust
use std::fmt::Display;
fn afficher_paire<T, U>(a: T, b: U)
where T: Display, U: Display {
    println!("{a} / {b}");
}
```
Le type paramétré doit satisfaire les comportements requis, mais les types concrets ne sont pas imposés.

## `impl Trait` et `dyn Trait`
```rust
trait Etiquette { fn texte(&self) -> &str; }
struct Produit(String);
impl Etiquette for Produit { fn texte(&self) -> &str { &self.0 } }
fn statique(x: &impl Etiquette) { println!("{}", x.texte()); }
fn dynamique(x: &dyn Etiquette) { println!("{}", x.texte()); }
```
`impl Trait` dans un paramètre permet la répartition statique ; `dyn Trait` utilise un trait object, via une référence ou un pointeur, pour un dispatch dynamique. Un trait doit être *dyn compatible* pour servir de trait object.

## Traits dérivés et traits standard
```rust
#[derive(Debug, Clone, PartialEq)]
struct Utilisateur { id: u32, nom: String }
```
`Debug` affiche pour le débogage, `Clone` permet une copie explicite, `PartialEq` permet une comparaison. Un `struct` avec `String` ne peut pas dériver `Copy`.

## `Default` et implémentations génériques
```rust
#[derive(Debug)]
struct Boite<T> { contenu: T }
impl<T> Boite<T> { fn nouveau(contenu: T) -> Self { Self { contenu } } }
fn main() { let b = Boite::nouveau(42); println!("{:?}", b); }
```

## À retenir
- Générique : paramétrer un type.
- Trait : contrat de comportement.
- Trait bound : comportement exigé par le code.
- `impl Trait` / `dyn Trait` : deux mécanismes différents de polymorphisme.
- Préférer les solutions simples : éviter les génériques quand un type concret suffit.

## Exercices et vérifications
- [[09 - Index des TP]] : 6 exercices de difficulté croissante.
- [[QCM Chapitre 09]] et [[Correspondances Chapitre 09]].
- [[Evaluation du lot 03]] : validation transversale.

## Erreurs fréquentes
- Confondre copie, emprunt et transfert de propriété.
- Corriger des erreurs de compilation en ajoutant aveuglément des `clone()`.
- Mélanger durée de vie de la donnée et annotations syntaxiques.
- Généraliser un programme avant de comprendre son besoin réel.

## Ressources techniques
- [The Rust Book](https://doc.rust-lang.org/book/) · [Rust By Example](https://doc.rust-lang.org/rust-by-example/)
