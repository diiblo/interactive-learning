# Corrige 11-06 - Bibliothèque Cargo

**Référence :** [[TP 11-06 - Bibliothèque Cargo]]. Solution multi-fichiers : créer le package avec `cargo new carnet`, puis ajouter les fichiers ci-dessous. **Ne pas** coller les trois sections dans un seul `main.rs`.

### src/lib.rs
```rust
pub mod contact;
```

### src/contact.rs
```rust
#[derive(Debug, PartialEq)]
pub struct Contact { pub nom: String }
impl Contact { pub fn nouveau(nom: &str) -> Self { Self { nom: nom.to_owned() } } }
#[cfg(test)] mod tests {
 use super::*;
 #[test] fn creation() { assert_eq!(Contact::nouveau("Ada").nom, "Ada"); }
}
```

### src/main.rs (Cargo.toml : name = "carnet")
```rust
use carnet::contact::Contact;
fn main() { println!("{:?}", Contact::nouveau("Ada")); }
```

## Vérification
- `cargo test` doit passer.
- `cargo run` doit afficher le contact créé.
- La bibliothèque expose `contact::Contact` sans recopier la structure dans `main.rs`.
