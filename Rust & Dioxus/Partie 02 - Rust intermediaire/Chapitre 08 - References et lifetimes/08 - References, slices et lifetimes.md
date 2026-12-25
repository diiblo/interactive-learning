# Chapitre 08 — References, slices et lifetimes

> [!abstract] Objectif
> Comprendre les concepts du chapitre et savoir les appliquer dans du code Rust sans copier le corrigé.

**Prérequis :** [[07 - Ownership, borrowing et mouvements]] · **Suite :** [[09 - Traits, generiques et polymorphisme]]

**Environnement :** `cargo new chapitre_08` ; chaque exemple est autonome dans `src/main.rs` ; utiliser `cargo run`, `cargo test` et `cargo clippy`.

## Les références ne doivent jamais être pendantes
Une référence Rust doit toujours viser une valeur valide. Le compilateur contrôle cela grâce aux durées de vie (*lifetimes*). Les annotations ne prolongent pas la vie d'une valeur : elles décrivent des relations entre les références.

```rust
fn main() {
    let reference;
    {
        let nombre = 7;
        reference = &nombre;
        // Ici, référence fonctionne encore
    }
    // println!("{reference}"); // interdit : nombre n’existe plus
}
```

## Slices : des vues dans des données existantes
```rust
fn premier_mot(phrase: &str) -> &str {
    phrase.split_whitespace().next().unwrap_or("")
}
fn main() {
    let phrase = String::from("bonjour Rust");
    let premier = premier_mot(&phrase);
    println!("{premier}");
}
```
Le type `&str` contient une vue sur une chaîne UTF-8 ; `&[T]` une vue sur des éléments contigus. Un slice n'est pas propriétaire des éléments.

## Élision des lifetimes
Dans `fn premier_mot(phrase: &str) -> &str`, les règles d’élision permettent de comprendre que le résultat ne peut pas vivre plus longtemps que l’entrée. Ce n’est pas toujours possible avec plusieurs références.

```rust
fn plus_longue<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}
```
`'a` est ici la durée commune compatible, pas une commande de prolongation de vie.

## Struct contenant une référence
```rust
struct Extrait<'a> {
    contenu: &'a str,
}
fn main() {
    let texte = String::from("un article");
    let extrait = Extrait { contenu: &texte[..2] };
    println!("{}", extrait.contenu);
}
```
Si la structure doit survivre à la donnée d’origine, la rendre propriétaire avec `String` plutôt que conserver `&str`.

## Éviter les faux problèmes
```rust
fn creer_etiquette(nom: &str) -> String {
    format!("Utilisateur : {nom}")
}
```
Retourner `String` quand on construit une nouvelle chaîne ; ne pas tenter de retourner `&str` vers une variable locale `String`.

## Références mutables et vues
```rust
fn main() {
    let mut valeurs = vec![1, 2, 3];
    let premier = &valeurs[0];
    println!("{premier}");
    valeurs.push(4); // possible après le dernier usage de premier
}
```
Si l'emprunt était utilisé après `push`, le code serait refusé, car la réallocation du vecteur pourrait invalider la référence.

## Exercices et vérifications
- [[08 - Index des TP]] : 6 exercices de difficulté croissante.
- [[QCM Chapitre 08]] et [[Correspondances Chapitre 08]].
- [[Evaluation du lot 03]] : validation transversale.

## Erreurs fréquentes
- Confondre copie, emprunt et transfert de propriété.
- Corriger des erreurs de compilation en ajoutant aveuglément des `clone()`.
- Mélanger durée de vie de la donnée et annotations syntaxiques.
- Généraliser un programme avant de comprendre son besoin réel.

## Ressources techniques
- [The Rust Book](https://doc.rust-lang.org/book/) · [Rust By Example](https://doc.rust-lang.org/rust-by-example/)
