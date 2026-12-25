# Corrige 08-02 - Fenêtre de valeurs

**Solution du :** [[TP 08-02 - Fenêtre de valeurs]] · **Concept central :** [[08 - References, slices et lifetimes]]

## Solution de référence
Créer un projet Cargo individuel et remplacer `src/main.rs` par :

```rust
fn somme(v: &[i32]) -> i32 { v.iter().sum() }
fn main() { let v = [10,20,30,40]; assert_eq!(somme(&v[1..3]), 50); }
```

## Explication
La solution restitue une vue empruntée lorsque la source reste vivante ; quand elle fabrique une nouvelle valeur, elle rend une String possédée. Les annotations de lifetime expriment des contraintes, elles ne prolongent pas la vie des données.

## Vérifier
- `cargo run` et, si applicable, ajouter tes propres `assert_eq!`.
- Modifier une donnée de test et prévoir le comportement attendu.
- Refaire le TP sans afficher cette note.

## Pour aller plus loin
Explique comment tu modifierais le code pour gérer une entrée vide, une donnée absente ou une nouvelle variante.
