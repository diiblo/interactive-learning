# TP 04-03 — Majeur ou mineur

**Niveau :** Intermédiaire · **Chapitre :** [[04 - Fonctions, portee et valeurs de retour]]

## Situation et travail demandé
Créer `categorie_age(age: u8) -> &'static str` : moins de 18 = mineur, sinon majeur. Tester 17 et 18.

## Résultat attendu
17 => mineur ; 18 => majeur.

## Méthode de travail
1. Reformuler le problème et prévoir le résultat sur papier.
2. Écrire une solution personnelle dans un projet Cargo (`src/main.rs`).
3. Vérifier avec `cargo check` puis lancer `cargo run`.
4. Tester au moins une entrée limite en plus du cas demandé.
5. Comparer les résultats attendus aux résultats obtenus.

## Pour aller plus loin
Ajouter une catégorie `senior` à partir de 65 ans.

## Validation personnelle
- [ ] Mon programme compile.
- [ ] Le résultat attendu est obtenu.
- [ ] Un cas limite est testé.
- [ ] Je peux expliquer les choix de types et de fonctions.

> [!warning] Ne pas consulter avant d'avoir essayé
> [[Corrige 04-03 - Majeur ou mineur]]

Retour : [[04 - Index des TP]].
