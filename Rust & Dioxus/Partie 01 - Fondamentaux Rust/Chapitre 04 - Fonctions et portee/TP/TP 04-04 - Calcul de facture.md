# TP 04-04 — Calcul de facture

**Niveau :** Intermédiaire · **Chapitre :** [[04 - Fonctions, portee et valeurs de retour]]

## Situation et travail demandé
Créer `sous_total(prix_centimes: i64, quantite: u32) -> i64` et `appliquer_remise(total: i64, pourcent: u32) -> i64`.

## Résultat attendu
3 articles à 500 centimes avec 10 % donnent 1350 centimes.

## Méthode de travail
1. Reformuler le problème et prévoir le résultat sur papier.
2. Écrire une solution personnelle dans un projet Cargo (`src/main.rs`).
3. Vérifier avec `cargo check` puis lancer `cargo run`.
4. Tester au moins une entrée limite en plus du cas demandé.
5. Comparer les résultats attendus aux résultats obtenus.

## Pour aller plus loin
Écrire deux tests unitaires avec `assert_eq!`.

## Validation personnelle
- [ ] Mon programme compile.
- [ ] Le résultat attendu est obtenu.
- [ ] Un cas limite est testé.
- [ ] Je peux expliquer les choix de types et de fonctions.

> [!warning] Ne pas consulter avant d'avoir essayé
> [[Corrige 04-04 - Calcul de facture]]

Retour : [[04 - Index des TP]].
