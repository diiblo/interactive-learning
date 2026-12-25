# Chapitre 04 — Fonctions, portée et valeurs de retour

**Objectif :** décomposer un programme Rust en fonctions simples, réutilisables et testables.

**Prérequis :** chapitre 03 (présent dans l’archive cumulative) · **Suite :** [[05 - Chaines, slices et collections]]

## 1. Pourquoi créer des fonctions ?
Un grand `main` qui calcule, affiche et vérifie tout est difficile à maintenir. Une fonction possède un nom, des paramètres typés, un corps et éventuellement un type de retour.

```rust
fn carre(nombre: i32) -> i32 {
    nombre * nombre
}

fn main() {
    println!("{}", carre(6)); // 36
}
```

La dernière expression **sans point-virgule** est retournée. Avec `;`, elle devient une instruction dont la valeur est `()` ; ce n'est pas le type `i32` annoncé.

## 2. Paramètres, arguments et types

```rust
fn saluer(nom: &str) {
    println!("Bonjour {nom} !");
}

fn additionner(a: i32, b: i32) -> i32 { a + b }

fn main() {
    saluer("Ada");
    println!("{}", additionner(4, 5));
}
```

- `nom: &str` : paramètre emprunté (une vue de texte) ; nous étudierons l'emprunt en détail au chapitre 07.
- `a` et `b` : paramètres ; `4` et `5` : arguments lors de l'appel.
- Les paramètres ont un type explicite ; Rust vérifie les appels à la compilation.

## 3. Expressions, `return` et conditions

```rust
fn categorie(note: u8) -> &'static str {
    if note >= 10 { "admis" } else { "ajourné" }
}

fn est_pair(nombre: i32) -> bool { nombre % 2 == 0 }
```

L'expression `if` retourne ici la même sorte de donnée dans les deux branches. On peut employer `return valeur;` pour quitter tôt une fonction, notamment pour valider une entrée.

## 4. Portée et masquage (`shadowing`)

```rust
fn main() {
    let niveau = 2;
    {
        let niveau = 5;
        println!("dans le bloc : {niveau}");
    }
    println!("hors du bloc : {niveau}"); // 2
}
```

Une variable créée dans `{ ... }` ne vit que dans ce bloc. `let niveau = ...` crée une nouvelle liaison ; `mut` permettrait plutôt de modifier la même liaison.

## 5. Décomposer plutôt que dupliquer

```rust
fn prix_ttc(ht: f64, taux: f64) -> f64 { ht * (1.0 + taux) }
fn remise(prix: f64, pourcentage: f64) -> f64 { prix * (1.0 - pourcentage / 100.0) }

fn main() {
    let total = remise(prix_ttc(100.0, 0.2), 10.0);
    println!("{total:.2}"); // 108.00
}
```

**Attention :** les `f64` sont pratiques pour apprendre les calculs, mais la représentation approximative des flottants ne convient pas au stockage de montants financiers exacts. En production, privilégier des centimes entiers ou un type décimal adapté.

## 6. Tester une fonction

```rust
fn carre(x: i32) -> i32 { x * x }

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn carre_de_trois() { assert_eq!(carre(3), 9); }
}
```

Exécuter `cargo test`. Un bon test vérifie une valeur attendue et un cas limite.

## 7. Pièges fréquents
- Ajouter un `;` à l'expression finale d'une fonction retournant `i32`.
- Confondre variable hors de portée et variable non mutable.
- Mettre toutes les opérations dans `main`.
- Ignorer les cas limites (zéro, négatif, bornes).

## Mise en pratique
- [[04 - Index des TP]] — 6 TP, sans solution immédiate.
- [[QCM Chapitre 04]] · [[Correspondances Chapitre 04]]

**À retenir :** une bonne fonction fait une chose, possède des entrées explicites et se teste isolément.
