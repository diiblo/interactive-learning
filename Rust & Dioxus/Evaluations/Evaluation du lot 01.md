# Évaluation du lot 01 — Rust

**Durée indicative :** 45 à 75 minutes. **Sans consulter les corrigés.**

## Épreuve A — Connaissances (10 points)
1. Différencier `rustup`, `rustc` et Cargo (3 points).
2. Expliquer `let`, `let mut` et `const` (3 points).
3. Expliquer la différence entre `1..5` et `1..=5` (2 points).
4. Pourquoi les branches de `match` doivent-elles être exhaustives ? (2 points).

## Épreuve B — Programme autonome (10 points)
Créer un programme Cargo nommé `bilan_notes` qui :
1. stocke un tableau de 5 notes entières (2 points) ;
2. calcule la somme avec une boucle (2 points) ;
3. affiche la moyenne entière (2 points) ;
4. affiche `admis` si la moyenne est au moins 10, sinon `non admis` (2 points) ;
5. affiche une mention avec `match` : 0..=9 insuffisant ; 10..=13 passable ; 14..=16 bien ; 17..=20 très bien ; hors plage invalide (2 points).

### Réussite
- [ ] Je peux expliquer toutes mes décisions de code.
- [ ] `cargo fmt` et `cargo check` passent.
- [ ] J'obtiens au moins 14/20.

> [!success]- Pistes de correction
> **A :** rustup installe la toolchain, rustc compile, Cargo gère les projets ; `let` est immuable, `mut` autorise la réaffectation, `const` définit une constante ; `..` exclut la borne de fin, `..=` l'inclut ; `match` doit traiter chaque entrée possible.
>
> **B :** parcourir le tableau avec `for`, ajouter dans un compteur mutable, diviser par `notes.len()` converti au type voulu ; une expression `if` permet de produire l'admission ; un `match moyenne` avec les plages inclusives et `_` gère les mentions.
