# Corrige 08-06 - Analyseur sans copies

**Solution du :** [[TP 08-06 - Analyseur sans copies]] · **Concept central :** [[08 - References, slices et lifetimes]]

## Solution de référence
Créer un projet Cargo individuel et remplacer `src/main.rs` par :

```rust
fn parties(phrase: &str) -> Vec<&str> { phrase.split_whitespace().collect() }
fn main() { let texte = String::from("été  en Rust"); let mots = parties(&texte); assert_eq!(mots, vec!["été", "en", "Rust"]); }
```

## Explication
La solution restitue une vue empruntée lorsque la source reste vivante ; quand elle fabrique une nouvelle valeur, elle rend une String possédée. Les annotations de lifetime expriment des contraintes, elles ne prolongent pas la vie des données.

## Vérifier
- `cargo run` et, si applicable, ajouter tes propres `assert_eq!`.
- Modifier une donnée de test et prévoir le comportement attendu.
- Refaire le TP sans afficher cette note.

## Pour aller plus loin
Explique comment tu modifierais le code pour gérer une entrée vide, une donnée absente ou une nouvelle variante.
