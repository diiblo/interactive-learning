# Corrige 09-03 - Boîte générique

**Solution du :** [[TP 09-03 - Boîte générique]] · **Concept central :** [[09 - Traits, generiques et polymorphisme]]

## Solution de référence
Créer un projet Cargo individuel et remplacer `src/main.rs` par :

```rust
struct Boite<T> { valeur: T }
impl<T> Boite<T> { fn nouvelle(valeur: T) -> Self { Self { valeur } } fn lire(&self) -> &T { &self.valeur } }
fn main() { let a = Boite::nouvelle(String::from("oui")); let b = Boite::nouvelle(4); assert_eq!(a.lire(), "oui"); assert_eq!(*b.lire(), 4); }
```

## Explication
Le paramètre de type généralise la structure ; le trait définit ce que le type doit savoir faire. Avec dyn, plusieurs types concrets peuvent partager une même collection via Box.

## Vérifier
- `cargo run` et, si applicable, ajouter tes propres `assert_eq!`.
- Modifier une donnée de test et prévoir le comportement attendu.
- Refaire le TP sans afficher cette note.

## Pour aller plus loin
Explique comment tu modifierais le code pour gérer une entrée vide, une donnée absente ou une nouvelle variante.
