# Corrige 09-04 - Générique contraint

**Solution du :** [[TP 09-04 - Générique contraint]] · **Concept central :** [[09 - Traits, generiques et polymorphisme]]

## Solution de référence
Créer un projet Cargo individuel et remplacer `src/main.rs` par :

```rust
use std::fmt::Display;
fn montrer<T: Display, U: Display>(a: T, b: U) { println!("{a} / {b}"); }
fn main() { montrer(7, "points"); }
```

## Explication
Le paramètre de type généralise la structure ; le trait définit ce que le type doit savoir faire. Avec dyn, plusieurs types concrets peuvent partager une même collection via Box.

## Vérifier
- `cargo run` et, si applicable, ajouter tes propres `assert_eq!`.
- Modifier une donnée de test et prévoir le comportement attendu.
- Refaire le TP sans afficher cette note.

## Pour aller plus loin
Explique comment tu modifierais le code pour gérer une entrée vide, une donnée absente ou une nouvelle variante.
