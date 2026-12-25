# Corrige 09-01 - Premier élément générique

**Solution du :** [[TP 09-01 - Premier élément générique]] · **Concept central :** [[09 - Traits, generiques et polymorphisme]]

## Solution de référence
Créer un projet Cargo individuel et remplacer `src/main.rs` par :

```rust
fn premier<T>(v: &[T]) -> Option<&T> { v.first() }
fn main() { assert_eq!(premier(&[2,3]), Some(&2)); assert_eq!(premier(&["a","b"]), Some(&"a")); let v: [i32; 0] = []; assert_eq!(premier(&v), None); }
```

## Explication
Le paramètre de type généralise la structure ; le trait définit ce que le type doit savoir faire. Avec dyn, plusieurs types concrets peuvent partager une même collection via Box.

## Vérifier
- `cargo run` et, si applicable, ajouter tes propres `assert_eq!`.
- Modifier une donnée de test et prévoir le comportement attendu.
- Refaire le TP sans afficher cette note.

## Pour aller plus loin
Explique comment tu modifierais le code pour gérer une entrée vide, une donnée absente ou une nouvelle variante.
