# TP 05-04 — Recherche sécurisée

**Niveau :** Intermédiaire · **Chapitre :** [[05 - Chaines, slices et collections]]

## Situation et travail demandé
À partir d’un `Vec<i32>`, écrire `lire(valeurs: &[i32], index: usize) -> Option<i32>`.

## Résultat attendu
Indice 1 de `[10,20]` => `Some(20)` ; indice 5 => `None`.

## Méthode de travail
1. Reformuler le problème et prévoir le résultat sur papier.
2. Écrire une solution personnelle dans un projet Cargo (`src/main.rs`).
3. Vérifier avec `cargo check` puis lancer `cargo run`.
4. Tester au moins une entrée limite en plus du cas demandé.
5. Comparer les résultats attendus aux résultats obtenus.

## Pour aller plus loin
Afficher un message clair avec `match` sur le résultat.

## Validation personnelle
- [ ] Mon programme compile.
- [ ] Le résultat attendu est obtenu.
- [ ] Un cas limite est testé.
- [ ] Je peux expliquer les choix de types et de fonctions.

> [!warning] Ne pas consulter avant d'avoir essayé
> [[Corrige 05-04 - Recherche sécurisée]]

Retour : [[05 - Index des TP]].
