# Chapitre 03 — Conditions, match et boucles

> [!abstract] Objectif
> Écrire des programmes qui prennent des décisions et répètent des opérations. Prérequis : [[02 - Variables, types et operateurs]].

## 1. Une expression produit une valeur

```rust
let nombre = 7;
let categorie = if nombre % 2 == 0 { "pair" } else { "impair" };
println!("{categorie}");
```

En Rust, `if` peut être une expression. Ses branches doivent fournir des valeurs compatibles quand on utilise leur résultat. Le dernier élément d'un bloc, **sans point-virgule**, peut être la valeur renvoyée par ce bloc.

## 2. `if`, `else if` et `else`

```rust
let note = 14;
if note >= 16 {
    println!("Très bien");
} else if note >= 10 {
    println!("Admis");
} else {
    println!("À revoir");
}
```

La condition doit être de type `bool` : Rust n'accepte pas un entier comme condition. L'ordre des tests est important, car la première branche vraie est choisie.

## 3. `match` : choisir parmi des cas

```rust
let choix = 2;
match choix {
    1 => println!("Créer"),
    2 => println!("Afficher"),
    3 => println!("Quitter"),
    _ => println!("Choix inconnu"),
}
```

`match` confronte une valeur à plusieurs motifs. Les cas doivent être **exhaustifs** ; `_` sert souvent de cas par défaut. On peut regrouper des motifs avec `|` et tester des intervalles inclusifs avec `..=`.

```rust
let score = 73;
let mention = match score {
    0..=49 => "Insuffisant",
    50..=69 => "Passable",
    70..=89 => "Bien",
    90..=100 => "Excellent",
    _ => "Hors plage",
};
println!("{mention}");
```

## 4. Trois manières de répéter

### `loop` : répéter jusqu'à un arrêt explicite

```rust
let mut compteur = 0;
loop {
    compteur += 1;
    if compteur == 3 { break; }
}
```

### `while` : répéter tant qu'une condition est vraie

```rust
let mut n = 3;
while n > 0 {
    println!("{n}");
    n -= 1;
}
```

### `for` : parcourir une série

```rust
for n in 1..=5 { println!("{n}"); }
```

`1..5` exclut 5 ; `1..=5` inclut 5. `continue` saute à l'itération suivante ; `break` quitte la boucle.

## 5. Boucles et collections

```rust
let notes = [12, 9, 17];
let mut somme = 0;
for note in notes { somme += note; }
println!("Somme : {somme}");
```

Pour un premier parcours simple, `for` est généralement plus lisible qu'une boucle manuelle avec indices.

## 6. Premières saisies utilisateur

```rust
use std::io;
fn main() {
    let mut entree = String::new();
    println!("Entrez un nombre :");
    io::stdin().read_line(&mut entree).expect("Lecture impossible");
    let nombre: i32 = entree.trim().parse().expect("Nombre invalide");
    println!("Double : {}", nombre * 2);
}
```

`read_line` lit une ligne, `trim` retire les espaces de bord et le retour à la ligne, `parse` convertit vers le type demandé. Cette version suppose une saisie valide : les erreurs seront traitées proprement au chapitre 10.

## 7. Atelier guidé : petit menu
1. Affichez `1. Bonjour`, `2. Au revoir` et `3. Quitter`.
2. Demandez un numéro.
3. Utilisez `match` pour afficher le message associé.
4. Répétez jusqu'au choix 3.
5. Vérifiez un choix hors plage et une saisie non numérique.

## À retenir
- `if` et `match` peuvent produire une valeur.
- `match` doit couvrir tous les cas possibles.
- `for` est adapté aux parcours, `while` à une condition, `loop` à une boucle avec sortie explicite.
- Une saisie peut échouer ; ne confondez pas logique du programme et validité des données.

**Exercices :** [[03 - Index des TP]]. **Évaluation :** [[Evaluation du lot 01]].
