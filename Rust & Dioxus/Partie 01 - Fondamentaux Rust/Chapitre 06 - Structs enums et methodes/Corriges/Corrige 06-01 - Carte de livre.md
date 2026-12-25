# Corrigé — TP 06-01 : Carte de livre

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
struct Livre { titre: String, pages: u32 }
fn main() {
    let livre = Livre { titre: "Rust pratique".to_string(), pages: 230 };
    println!("{} — {} pages", livre.titre, livre.pages);
}
```

## Explication
La structure rassemble deux informations appartenant à la même entité.

## Vérification
La sortie contient le titre et le nombre de pages.

**Exercice supplémentaire :** Ajouter un champ `disponible: bool`.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 06-01 - Carte de livre]].
