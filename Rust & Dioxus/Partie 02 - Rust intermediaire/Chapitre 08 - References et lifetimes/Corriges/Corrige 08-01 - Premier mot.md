# Corrige 08-01 - Premier mot

**Solution du :** [[TP 08-01 - Premier mot]] · **Concept central :** [[08 - References, slices et lifetimes]]

## Solution de référence
Créer un projet Cargo individuel et remplacer `src/main.rs` par :

```rust
fn premier_mot(s: &str) -> &str { s.split_whitespace().next().unwrap_or("") }
fn main() { assert_eq!(premier_mot("Rust et Dioxus"), "Rust"); assert_eq!(premier_mot(""), ""); }
```

## Explication
La solution restitue une vue empruntée lorsque la source reste vivante ; quand elle fabrique une nouvelle valeur, elle rend une String possédée. Les annotations de lifetime expriment des contraintes, elles ne prolongent pas la vie des données.

## Vérifier
- `cargo run` et, si applicable, ajouter tes propres `assert_eq!`.
- Modifier une donnée de test et prévoir le comportement attendu.
- Refaire le TP sans afficher cette note.

## Pour aller plus loin
Explique comment tu modifierais le code pour gérer une entrée vide, une donnée absente ou une nouvelle variante.
