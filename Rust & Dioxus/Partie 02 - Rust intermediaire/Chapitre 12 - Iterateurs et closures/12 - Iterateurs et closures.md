# Chapitre 12 — Itérateurs et closures

> [!abstract] Objectif
> Traiter des collections avec des itérateurs, écrire des closures et choisir entre transformation paresseuse et collecte des résultats.

**Prérequis :** [[11 - Modules, crates et organisation du code]] · **Suite :** [[02 - Programme]]

## 1. Une closure est une fonction anonyme qui peut capturer son environnement

```rust
let seuil = 10;
let depasse = |n: &i32| *n > seuil;
println!("{}", depasse(&12)); // true
```

Une closure peut emprunter ou déplacer des valeurs capturées. `move` force la capture par valeur (ce qui peut faire un `Copy` pour les types concernés). Comprendre les traits `Fn`, `FnMut`, `FnOnce` aide à choisir la bonne API.

## 2. Comprendre `iter`, `iter_mut` et `into_iter`

```rust
let mut notes = vec![10, 12, 14];
for n in notes.iter() { println!("{n}"); }   // emprunte
for n in notes.iter_mut() { *n += 1; }      // emprunte mutablement
for n in notes.into_iter() { println!("{n}"); } // consomme le Vec
```

Après `into_iter()` sur `Vec<T>`, la collection d'origine n'est plus utilisable.

## 3. Construire une chaîne d'itérateurs

```rust
let scores = vec![5, 12, 18, 9];
let doubles: Vec<i32> = scores.iter()
    .filter(|&&n| n >= 10)
    .map(|&n| n * 2)
    .collect();
assert_eq!(doubles, vec![24, 36]);
```

`filter` garde des éléments ; `map` les transforme ; `collect` consomme l'itérateur et matérialise le résultat. Sans consommation, la chaîne n'effectue aucun traitement effectif.

## 4. `find`, `any`, `all`, `fold`, `sum`

```rust
let valeurs = [3, 6, 9];
assert_eq!(valeurs.iter().copied().sum::<i32>(), 18);
assert!(valeurs.iter().any(|&n| n > 8));
assert!(valeurs.iter().all(|&n| n > 0));
assert_eq!(valeurs.iter().find(|&&n| n == 6), Some(&6));
```

`fold` accumule un état général. Utiliser `sum` quand il suffit ; éviter `fold` par réflexe.

## 5. Erreurs dans un pipeline

```rust
fn convertir(lignes: &[&str]) -> Result<Vec<i32>, std::num::ParseIntError> {
    lignes.iter().map(|s| s.parse::<i32>()).collect()
}
assert_eq!(convertir(&["4", "8"]).unwrap(), vec![4, 8]);
assert!(convertir(&["4", "non"]).is_err());
```

`collect` peut agréger un itérateur de `Result<T,E>` vers `Result<Vec<T>,E>` : il s'arrête à la première erreur.

## 6. Lisibilité et performance
Les itérateurs sont souvent optimisés à la compilation ; leur avantage n'est pas une garantie de performance dans tous les cas. Mesure si c'est important. Une boucle explicite reste préférable lorsqu'elle rend les effets et les erreurs plus compréhensibles.

## Synthèse
- Closure : comportement court, éventuellement dépendant de variables extérieures.
- Itérateur : parcours paresseux, consommé par une méthode terminale.
- `iter` emprunte, `iter_mut` emprunte mutablement, `into_iter` peut consommer.
- `filter`, `map`, `find`, `collect`, `fold` répondent à des besoins distincts.

**À faire :** [[12 - Index des TP]] → [[QCM Chapitre 12]] → [[Correspondances Chapitre 12]] → [[Evaluation du lot 04]] → [[Projet 02 - Gestionnaire de fichiers]].

**Références :** [The Rust Book — Closures and Iterators](https://doc.rust-lang.org/book/ch13-00-functional-features.html).
