# Chapitre 07 — Ownership, borrowing et mouvements

> [!abstract] Objectif
> Comprendre les concepts du chapitre et savoir les appliquer dans du code Rust sans copier le corrigé.

**Prérequis :** Chapitre 06 (archive cumulative) · **Suite :** [[08 - References, slices et lifetimes]]

**Environnement :** `cargo new chapitre_07` ; chaque exemple est autonome dans `src/main.rs` ; utiliser `cargo run`, `cargo test` et `cargo clippy`.

## Pourquoi l’ownership ?
Rust attribue à chaque valeur un propriétaire. Une valeur ne peut avoir qu’un seul propriétaire à un instant donné et la ressource est libérée lorsque ce propriétaire sort de portée. Ce modèle permet d’éviter de nombreux bugs mémoire sans ramasse-miettes.

```rust
fn main() {
    let texte = String::from("Bonjour");
    let autre = texte; // transfert de propriété (move)
    println!("{autre}");
    // println!("{texte}"); // erreur : texte a été déplacé
}
```

Un entier `i32` possède `Copy` : `let b = a` en copie la valeur. `String` possède son stockage dynamique et ne possède pas `Copy`.

## Borrowing : prêter sans déplacer
Un emprunt immuable `&T` permet de lire sans prendre la propriété.

```rust
fn longueur(texte: &str) -> usize { texte.len() }
fn main() {
    let message = String::from("Rust");
    println!("{}", longueur(&message));
    println!("{message}"); // propriétaire toujours utilisable
}
```

Une référence mutable `&mut T` permet de modifier :

```rust
fn ajouter_point(texte: &mut String) { texte.push('!'); }
fn main() {
    let mut nom = String::from("Ada");
    ajouter_point(&mut nom);
    println!("{nom}");
}
```

## Règles des emprunts
Pendant qu’une valeur possède un emprunt mutable actif, elle ne peut pas avoir d’autre emprunt actif. Plusieurs emprunts immuables simultanés sont possibles s’il n’existe pas d’emprunt mutable actif. Avec le non-lexical lifetimes, la période d'emprunt s'arrête au dernier usage, pas forcément à la fin du bloc.

```rust
fn main() {
    let mut texte = String::from("abc");
    let vue = &texte;
    println!("{vue}"); // dernier usage de vue
    let edition = &mut texte;
    edition.push('d'); // autorisé
}
```

## Move dans les fonctions et retour de propriété
```rust
fn convertir(texte: String) -> String {
    texte.trim().to_uppercase()
}
fn main() {
    let avant = String::from("  rust  ");
    let apres = convertir(avant);
    println!("{apres}");
}
```
Une fonction qui n’a besoin que de lire devrait accepter `&str` plutôt que `String`. Éviter `clone()` par réflexe : choisir qui possède et qui emprunte.

## Données composites : emprunt de champs
```rust
struct Fiche { nom: String, score: u32 }
fn afficher(f: &Fiche) { println!("{} : {}", f.nom, f.score); }
fn main() {
    let fiche = Fiche { nom: "Mina".into(), score: 12 };
    afficher(&fiche);
    println!("{}", fiche.score);
}
```

## À savoir prédire
- `String` déplacé : ancienne variable inutilisable.
- `&str` transmis : donnée non déplacée.
- Deux `&mut` simultanés sur la même valeur : erreur de compilation.
- `clone()` crée une nouvelle valeur possédée, avec un coût potentiel.

## Exercices et vérifications
- [[07 - Index des TP]] : 6 exercices de difficulté croissante.
- [[QCM Chapitre 07]] et [[Correspondances Chapitre 07]].
- [[Evaluation du lot 03]] : validation transversale.

## Erreurs fréquentes
- Confondre copie, emprunt et transfert de propriété.
- Corriger des erreurs de compilation en ajoutant aveuglément des `clone()`.
- Mélanger durée de vie de la donnée et annotations syntaxiques.
- Généraliser un programme avant de comprendre son besoin réel.

## Ressources techniques
- [The Rust Book](https://doc.rust-lang.org/book/) · [Rust By Example](https://doc.rust-lang.org/rust-by-example/)
