# Évaluation du lot 04 — Chapitres 10 à 12

**Avant de consulter les corrigés** : temps recommandé 60–90 minutes. Barème /100.

## Partie A — Compréhension (/30)
1. (/5) Explique la différence entre `Option<T>` et `Result<T,E>`.
2. (/5) Qu’arrive-t-il quand `?` reçoit un `Err` dans une fonction retournant `Result` ?
3. (/5) Explique la différence entre package, crate et module.
4. (/5) Pourquoi rendre privé un champ de structure ?
5. (/5) Compare `iter()`, `iter_mut()` et `into_iter()`.
6. (/5) Pourquoi `map` sans consommateur n'exécute-t-il pas forcément son traitement ?

## Partie B — Lecture de code (/30)
Pour chaque fragment, prédis le résultat puis exécute-le.

**B1 (/10)**
```rust
let x: Option<i32> = None;
println!("{}", x.unwrap_or(7));
```

**B2 (/10)**
```rust
let nombres = [1, 2, 3, 4];
let total: i32 = nombres.iter().filter(|&&n| n % 2 == 0).sum();
println!("{total}");
```

**B3 (/10)** : explique pourquoi ceci ne compile pas et propose une correction.
```rust
mod secret { fn cle() -> i32 { 3 } }
fn main() { println!("{}", secret::cle()); }
```

## Partie C — Programme autonome (/40)
Implémente `fn parser_notes(xs: &[&str]) -> Result<Vec<u8>, String>`.
- Toute note doit être un entier entre 0 et 20.
- Dès qu’une valeur est invalide, retourne une erreur explicite.
- Les valeurs valides conservent leur ordre.
- Tests : entrée vide, `0`, `20`, `21`, `-1`, texte non numérique.
- Sépare le parser du `main` dans un module, et écris au moins deux tests `#[test]`.

## Critères de réussite
- 85–100 : acquis ; 70–84 : revoir les erreurs ; moins de 70 : refaire deux TP par chapitre.
- [ ] Évaluation effectuée sans consulter les solutions
- [ ] Corrections personnelles rédigées
- [ ] [[Projet 02 - Gestionnaire de fichiers]] commencé

> [!success]- Éléments de correction (ouvrir après la tentative)
> - B1 : `7` ; B2 : `6` ; B3 : rendre la fonction publique via `pub fn cle` dans ce module.
> - C : utiliser `parse::<u8>()` avec `map_err`, vérifier `<= 20`, et collecter un `Result<Vec<_>, String>`.
