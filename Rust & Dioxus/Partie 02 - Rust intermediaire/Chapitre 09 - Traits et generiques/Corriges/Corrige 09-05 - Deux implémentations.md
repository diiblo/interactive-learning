# Corrige 09-05 - Deux implémentations

**Solution du :** [[TP 09-05 - Deux implémentations]] · **Concept central :** [[09 - Traits, generiques et polymorphisme]]

## Solution de référence
Créer un projet Cargo individuel et remplacer `src/main.rs` par :

```rust
trait Resume { fn resume(&self) -> String; }
struct Livre { titre: String }
struct Film { titre: String }
impl Resume for Livre { fn resume(&self) -> String { format!("Livre: {}", self.titre) } }
impl Resume for Film { fn resume(&self) -> String { format!("Film: {}", self.titre) } }
fn imprimer<T: Resume>(x: &T) { println!("{}", x.resume()); }
fn main() { imprimer(&Livre { titre: "Rust".into() }); imprimer(&Film { titre: "Dioxus".into() }); }
```

## Explication
Le paramètre de type généralise la structure ; le trait définit ce que le type doit savoir faire. Avec dyn, plusieurs types concrets peuvent partager une même collection via Box.

## Vérifier
- `cargo run` et, si applicable, ajouter tes propres `assert_eq!`.
- Modifier une donnée de test et prévoir le comportement attendu.
- Refaire le TP sans afficher cette note.

## Pour aller plus loin
Explique comment tu modifierais le code pour gérer une entrée vide, une donnée absente ou une nouvelle variante.
