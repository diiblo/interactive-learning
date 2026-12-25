# TP 04-05 — Validateur de note

**Niveau :** Avancé · **Chapitre :** [[04 - Fonctions, portee et valeurs de retour]]

## Situation et travail demandé
Créer `valider_note(note: i32) -> bool` et `appreciation(note: i32) -> &'static str` : invalide hors 0..=20, insuffisant <10, admis <16, excellent sinon.

## Résultat attendu
Tester -1, 9, 10, 16 et 21, avec classification exacte.

## Méthode de travail
1. Reformuler le problème et prévoir le résultat sur papier.
2. Écrire une solution personnelle dans un projet Cargo (`src/main.rs`).
3. Vérifier avec `cargo check` puis lancer `cargo run`.
4. Tester au moins une entrée limite en plus du cas demandé.
5. Comparer les résultats attendus aux résultats obtenus.

## Pour aller plus loin
Ajouter `#[test]` pour les cinq cas limites.

## Validation personnelle
- [ ] Mon programme compile.
- [ ] Le résultat attendu est obtenu.
- [ ] Un cas limite est testé.
- [ ] Je peux expliquer les choix de types et de fonctions.

> [!warning] Ne pas consulter avant d'avoir essayé
> [[Corrige 04-05 - Validateur de note]]

Retour : [[04 - Index des TP]].
