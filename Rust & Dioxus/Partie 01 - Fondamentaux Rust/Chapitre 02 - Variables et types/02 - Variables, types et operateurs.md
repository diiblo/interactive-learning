# Chapitre 02 — Variables, types et opérateurs

> [!abstract] Objectif
> Choisir les bons types, manipuler les données et interpréter les erreurs de typage. Prérequis : [[01 - Introduction a Rust Rustup et Cargo]].

## 1. Créer une variable

```rust
fn main() {
    let prenom = "Ada";
    let age = 28;
    println!("{prenom} a {age} ans");
}
```

`let` lie un nom à une valeur. Par défaut, la liaison est **immuable** : on ne peut pas réaffecter `age`. L'inférence permet au compilateur de déterminer un type lorsque le contexte suffit.

```rust
let mut compteur = 0;
compteur += 1;
println!("{compteur}");
```

`mut` autorise une modification de la variable. Ne le mettez pas partout : utilisez-le lorsqu'un changement est réellement nécessaire.

## 2. Shadowing et constantes

```rust
let texte = "42";
let texte = texte.len(); // nouveau lien, nouveau type : usize
const MAX_ESSAIS: u32 = 5;
```

Le **shadowing** (`let` une seconde fois) crée un nouveau lien et peut changer le type. `mut`, au contraire, modifie une liaison existante et ne permet pas de changer son type. `const` définit une constante typée dont la valeur est calculable à la compilation.

## 3. Types simples

| Type | Usage | Exemple |
|---|---|---|
| `i32` | entier signé | `-12` |
| `u32` | entier non négatif | `12` |
| `usize` | taille/index | `tableau.len()` |
| `f64` | nombre à virgule flottante | `3.5` |
| `bool` | vrai/faux | `true` |
| `char` | un caractère Unicode | `'é'` |
| `&str` | tranche de texte empruntée | `"Rust"` |

`String` est un texte possédé et redimensionnable, présenté plus en détail au chapitre 05. Un `char` s'écrit entre apostrophes, une chaîne entre guillemets. Les valeurs flottantes ne sont pas appropriées pour représenter exactement les montants d'argent.

## 4. Les opérateurs

```rust
let a = 17;
let b = 5;
println!("{}", a + b); // 22
println!("{}", a / b); // 3 : division entière
println!("{}", a % b); // 2 : reste
println!("{}", a > b && b > 0); // true
```

Les comparaisons courantes sont `==`, `!=`, `<`, `<=`, `>`, `>=`. Les opérateurs booléens sont `&&`, `||` et `!`. Attention : `=` affecte une valeur, `==` compare deux valeurs.

## 5. Types composés

```rust
let personne: (&str, u32) = ("Maya", 21);
println!("{}", personne.0);
let notes = [12, 15, 18];
println!("{}", notes[1]);
```

Un **tuple** peut contenir plusieurs types ; un **tableau** `[T; N]` contient un nombre fixe d'éléments du même type. Les indices commencent à zéro. `notes[3]` serait hors limites pour ce tableau.

## 6. Conversions et limites

```rust
let age_texte = "28";
let age: u32 = age_texte.parse().expect("Âge invalide");
let total = age + 2;
println!("{total}");
```

On ne transforme pas du texte en entier par magie. `parse` peut échouer ; `expect` provoque alors un arrêt avec un message. Le chapitre 10 expliquera comment gérer cette erreur sans provoquer d'arrêt. Une conversion numérique explicite `as` demande de comprendre les éventuelles pertes de précision ou de plage.

## 7. Atelier guidé : facture simplifiée

```rust
fn main() {
    let prix_unitaire: u32 = 15;
    let quantite: u32 = 3;
    let total = prix_unitaire * quantite;
    println!("Total : {total} euros");
}
```

Remplacez la quantité, puis ajoutez une réduction fixe en euros. Vérifiez que la réduction ne produit pas de soustraction non valide pour un entier non signé.

## Erreurs classiques
- Oublier `mut` avant une réaffectation.
- Mélanger un entier et une chaîne sans conversion.
- Croire que `17 / 5` donne `3.4` avec deux entiers.
- Accéder à un indice qui n'existe pas.

## À retenir
Choisir un type adapté est une décision de conception. Le compilateur aide à repérer les incohérences, mais ne remplace pas la réflexion sur les données.

**Suite :** [[03 - Conditions match et boucles]]. **Exercices :** [[02 - Index des TP]].
