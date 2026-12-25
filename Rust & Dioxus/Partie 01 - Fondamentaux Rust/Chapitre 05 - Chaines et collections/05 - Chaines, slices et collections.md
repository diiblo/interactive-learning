# Chapitre 05 — Chaînes, slices et collections

**Objectif :** choisir une structure de données adaptée à une collection de valeurs et manipuler du texte en Unicode.

**Prérequis :** [[04 - Fonctions, portee et valeurs de retour]] · **Suite :** [[06 - Structs, enums et methodes]]

## 1. Tableaux et slices

```rust
fn somme(valeurs: &[i32]) -> i32 {
    valeurs.iter().sum()
}
fn main() {
    let notes = [12, 15, 9, 18]; // taille fixe
    println!("{}", somme(&notes[..]));
}
```

- `[i32; 4]` : tableau de taille connue à la compilation.
- `&[i32]` : slice, vue empruntée d'une séquence sans la copier.
- `iter()` parcourt les références des éléments.

## 2. `Vec<T>` : liste dynamique

```rust
fn main() {
    let mut scores: Vec<i32> = vec![5, 8];
    scores.push(13);
    for score in &scores { println!("{score}"); }
    println!("{:?}", scores.get(10)); // None, sans paniquer
}
```

`get(index)` rend `Option<&T>` ; `scores[index]` provoque un panic si l'indice n'existe pas. `remove` décale les éléments et `retain` filtre une collection.

## 3. `String`, `&str` et Unicode

```rust
fn normaliser(texte: &str) -> String {
    texte.trim().to_lowercase()
}
fn main() {
    let nom = String::from(" Élodie ");
    println!("{}", normaliser(&nom));
    println!("{}", "été".chars().count()); // 3 caractères Unicode
}
```

`String` possède le texte ; `&str` est une vue empruntée. En UTF-8, la longueur en octets (`len`) n'est pas toujours la longueur en caractères (`chars().count()`). L'indexation `texte[0]` n'est pas autorisée.

## 4. Traitements utiles

```rust
fn mots(phrase: &str) -> Vec<&str> {
    phrase.split_whitespace().collect()
}

fn main() {
    let mut tags = vec!["rust", "sql", "rust"];
    tags.sort_unstable();
    tags.dedup(); // supprime des doublons adjacents après le tri
    println!("{:?}", tags);
    println!("{:?}", mots("Rust  est agréable"));
}
```

## 5. `HashMap<K, V>` : associer des clés à des valeurs

```rust
use std::collections::HashMap;
fn main() {
    let mut stock = HashMap::new();
    stock.insert("clavier", 4);
    *stock.entry("clavier").or_insert(0) += 1;
    println!("{:?}", stock.get("clavier")); // Some(5)
}
```

L'ordre d'itération de `HashMap` n'est pas garanti. Pour afficher des données dans un ordre précis, trier les clés ou utiliser une structure ordonnée.

## 6. Modéliser un problème
- Liste de notes avec ordre : `Vec<i32>`.
- Identifiant vers quantité : `HashMap<String, u32>`.
- Configuration immuable courte : tableau.
- Texte en entrée d'une fonction : souvent `&str` plutôt que `String`.

## 7. Erreurs typiques
- Indexer un `String` comme un tableau.
- Oublier que `get()` retourne `Option`.
- Supposer qu'une `HashMap` maintient l'ordre d'insertion.
- Confondre le nombre d'octets et de caractères UTF-8.

## Mise en pratique
- [[05 - Index des TP]]
- [[QCM Chapitre 05]] · [[Correspondances Chapitre 05]]

**À retenir :** tableaux = taille fixe, `Vec` = ordre et taille dynamique, `HashMap` = recherche par clé.
