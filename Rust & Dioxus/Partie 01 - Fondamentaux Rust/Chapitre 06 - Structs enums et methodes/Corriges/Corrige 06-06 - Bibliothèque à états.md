# Corrigé — TP 06-06 : Bibliothèque à états

> [!success] Solution de référence
> Compare le raisonnement et les cas limites ; une autre solution peut aussi convenir.

## Solution Rust

```rust
enum Statut { Disponible, Emprunte { par: String } }
struct Livre { titre: String, statut: Statut }
impl Livre {
    fn emprunter(&mut self, nom: &str) -> bool {
        if matches!(&self.statut, Statut::Disponible) {
            self.statut = Statut::Emprunte { par: nom.to_string() }; true
        } else { false }
    }
    fn rendre(&mut self) { self.statut = Statut::Disponible; }
}
fn main() {
    let mut livre = Livre { titre: "Rust".into(), statut: Statut::Disponible };
    assert!(livre.emprunter("Ada"));
    assert!(!livre.emprunter("Grace"));
    livre.rendre();
    assert!(livre.emprunter("Grace"));
    println!("Vérifié : {}", livre.titre);
}
```

## Explication
L’état permet d’exprimer les transitions métier et d’interdire les transitions invalides.

## Vérification
Un emprunt réussi passe l’état à Emprunte ; un second renvoie false ; le retour rend le livre disponible.

**Exercice supplémentaire :** Ajouter une méthode qui affiche le nom de l’emprunteur courant.

- [ ] Je peux recopier l'idée sans regarder le corrigé.
- [ ] Je peux justifier chaque instruction.

**Recommencer :** [[TP 06-06 - Bibliothèque à états]].
