# Corrigé — TP 06-04 : Contact facultatif

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
struct Contact { nom: String, email: Option<String> }
fn afficher(c: &Contact) {
    println!("{}: {}", c.nom, c.email.as_deref().unwrap_or("aucun email"));
}
fn main() {
    afficher(&Contact { nom: "Ada".to_string(), email: Some("ada@example.org".to_string()) });
    afficher(&Contact { nom: "Grace".to_string(), email: None });
}
```

## Explication
`as_deref` convertit `Option<String>` emprunté en `Option<&str>`.

## Vérification
Les deux cas `Some` et `None` sont traités sans panic.

**Exercice supplémentaire :** Ajouter un numéro de téléphone facultatif.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 06-04 - Contact facultatif]].
