# Corrige 07-06 - Refactoriser le carnet

**Solution du :** [[TP 07-06 - Refactoriser le carnet]] · **Concept central :** [[07 - Ownership, borrowing et mouvements]]

## Solution de référence
Créer un projet Cargo individuel et remplacer `src/main.rs` par :

```rust
struct Contact { nom: String, telephone: String }
fn afficher(c: &Contact) { println!("{}: {}", c.nom, c.telephone); }
fn changer_tel(c: &mut Contact, telephone: &str) { c.telephone = telephone.to_string(); }
fn main() { let mut c = Contact { nom: "Mina".into(), telephone: "0101".into() }; afficher(&c); changer_tel(&mut c, "0202"); afficher(&c); assert_eq!(c.telephone, "0202"); }
```

## Explication
Les transferts de propriété et emprunts déterminent quelles variables restent accessibles. Un &T donne un accès en lecture ; un &mut T donne un accès modifiable, soumis aux règles d’exclusivité.

## Vérifier
- `cargo run` et, si applicable, ajouter tes propres `assert_eq!`.
- Modifier une donnée de test et prévoir le comportement attendu.
- Refaire le TP sans afficher cette note.

## Pour aller plus loin
Explique comment tu modifierais le code pour gérer une entrée vide, une donnée absente ou une nouvelle variante.
