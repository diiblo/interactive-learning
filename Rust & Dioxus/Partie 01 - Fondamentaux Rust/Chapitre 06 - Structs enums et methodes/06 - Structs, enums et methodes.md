# Chapitre 06 — Structures, énumérations et méthodes

**Objectif :** modéliser des entités métier avec des données cohérentes et un comportement explicite.

**Prérequis :** [[05 - Chaines, slices et collections]] · **Projet :** [[Projet 01 - Gestionnaire de contacts]]

## 1. `struct` : regrouper des champs

```rust
#[derive(Debug)]
struct Livre {
    titre: String,
    pages: u32,
    disponible: bool,
}

fn main() {
    let livre = Livre { titre: String::from("Rust"), pages: 210, disponible: true };
    println!("{livre:?}");
}
```

Une structure crée un nouveau type. Les champs nommés décrivent les données de l'entité. `#[derive(Debug)]` permet un affichage de diagnostic avec `:?`.

## 2. Méthodes et `impl`

```rust
struct Compte { solde: i64 }
impl Compte {
    fn nouveau(solde_initial: i64) -> Self { Self { solde: solde_initial } }
    fn deposer(&mut self, centimes: i64) {
        if centimes > 0 { self.solde += centimes; }
    }
    fn consulter(&self) -> i64 { self.solde }
}

fn main() {
    let mut compte = Compte::nouveau(1500);
    compte.deposer(250);
    assert_eq!(compte.consulter(), 1750);
}
```

- `&self` lit les données sans les consommer.
- `&mut self` peut modifier l'objet (variable déclarée `mut`).
- `Self` désigne le type en cours d'implémentation.
- Une fonction associée, comme `nouveau`, est appelée avec `::`.

## 3. `enum` : représenter des possibilités fermées

```rust
#[derive(Debug)]
enum EtatCommande {
    EnAttente,
    Expediee { suivi: String },
    Annulee,
}
fn decrire(etat: &EtatCommande) -> &str {
    match etat {
        EtatCommande::EnAttente => "en attente",
        EtatCommande::Expediee { .. } => "expédiée",
        EtatCommande::Annulee => "annulée",
    }
}
```

Un `enum` empêche les états arbitraires en limitant les variantes possibles. Une variante peut porter des données. Le `match` doit être exhaustif.

## 4. `Option<T>` : présence ou absence

```rust
struct Contact { nom: String, telephone: Option<String> }
fn afficher(contact: &Contact) {
    match &contact.telephone {
        Some(numero) => println!("{} : {}", contact.nom, numero),
        None => println!("{} : aucun numéro", contact.nom),
    }
}
```

`Option` remplace le besoin d'une valeur spéciale fragile comme une chaîne vide pour signifier « absent ».

## 5. Struct et méthodes d'une petite application

```rust
struct Panier { quantites: Vec<u32> }
impl Panier {
    fn ajouter(&mut self, quantite: u32) { if quantite > 0 { self.quantites.push(quantite); } }
    fn total(&self) -> u32 { self.quantites.iter().sum() }
}
```

Ce modèle sépare les **données** (`quantites`) des **règles** (`ajouter`, `total`).

## 6. Limites et prochaines notions
- Une structure ne remplace pas une base de données : le stockage arrive au chapitre 17.
- Les références, emprunts et déplacements de valeurs seront expliqués profondément au chapitre 07.
- Les erreurs métier détaillées avec `Result` arriveront au chapitre 10.

## Mise en pratique
- [[06 - Index des TP]]
- [[QCM Chapitre 06]] · [[Correspondances Chapitre 06]]
- [[Projet 01 - Gestionnaire de contacts]] — projet de synthèse sans solution immédiate.

**À retenir :** `struct` décrit une entité, `impl` ses comportements, `enum` ses états possibles.
