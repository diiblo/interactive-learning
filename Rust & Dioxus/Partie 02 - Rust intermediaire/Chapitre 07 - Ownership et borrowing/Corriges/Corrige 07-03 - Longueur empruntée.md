# Corrige 07-03 - Longueur empruntée

**Solution du :** [[TP 07-03 - Longueur empruntée]] · **Concept central :** [[07 - Ownership, borrowing et mouvements]]

## Solution de référence
Créer un projet Cargo individuel et remplacer `src/main.rs` par :

```rust
fn taille(texte: &str) -> usize { texte.len() }
fn main() { let s = String::from("bonjour"); assert_eq!(taille(&s), 7); assert_eq!(taille("ok"), 2); println!("{s}"); }
```

## Explication
Les transferts de propriété et emprunts déterminent quelles variables restent accessibles. Un &T donne un accès en lecture ; un &mut T donne un accès modifiable, soumis aux règles d’exclusivité.

## Vérifier
- `cargo run` et, si applicable, ajouter tes propres `assert_eq!`.
- Modifier une donnée de test et prévoir le comportement attendu.
- Refaire le TP sans afficher cette note.

## Pour aller plus loin
Explique comment tu modifierais le code pour gérer une entrée vide, une donnée absente ou une nouvelle variante.
