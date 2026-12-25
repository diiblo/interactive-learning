# Corrige 07-01 - Suivre un move

**Solution du :** [[TP 07-01 - Suivre un move]] · **Concept central :** [[07 - Ownership, borrowing et mouvements]]

## Solution de référence
Créer un projet Cargo individuel et remplacer `src/main.rs` par :

```rust
fn main() { let premier = String::from("bonjour"); let second = premier; println!("{second}"); }
```

## Explication
Les transferts de propriété et emprunts déterminent quelles variables restent accessibles. Un &T donne un accès en lecture ; un &mut T donne un accès modifiable, soumis aux règles d’exclusivité.

## Vérifier
- `cargo run` et, si applicable, ajouter tes propres `assert_eq!`.
- Modifier une donnée de test et prévoir le comportement attendu.
- Refaire le TP sans afficher cette note.

## Pour aller plus loin
Explique comment tu modifierais le code pour gérer une entrée vide, une donnée absente ou une nouvelle variante.
