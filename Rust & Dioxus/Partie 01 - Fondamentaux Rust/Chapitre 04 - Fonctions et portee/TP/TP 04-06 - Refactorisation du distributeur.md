# TP 04-06 — Refactorisation du distributeur

**Niveau :** Avancé · **Chapitre :** [[04 - Fonctions, portee et valeurs de retour]]

## Situation et travail demandé
Reprendre le mini distributeur du chapitre 03. Extraire `peut_retirer(solde: i64, montant: i64) -> bool` et `nouveau_solde(...) -> i64` ; refuser tout montant négatif ou nul.

## Résultat attendu
Un retrait de 20 sur 100 laisse 80 ; retrait de 120 ou -5 refusé.

## Méthode de travail
1. Reformuler le problème et prévoir le résultat sur papier.
2. Écrire une solution personnelle dans un projet Cargo (`src/main.rs`).
3. Vérifier avec `cargo check` puis lancer `cargo run`.
4. Tester au moins une entrée limite en plus du cas demandé.
5. Comparer les résultats attendus aux résultats obtenus.

## Pour aller plus loin
Rebrancher ces fonctions dans le menu interactif du chapitre 03.

## Validation personnelle
- [ ] Mon programme compile.
- [ ] Le résultat attendu est obtenu.
- [ ] Un cas limite est testé.
- [ ] Je peux expliquer les choix de types et de fonctions.

> [!warning] Ne pas consulter avant d'avoir essayé
> [[Corrige 04-06 - Refactorisation du distributeur]]

Retour : [[04 - Index des TP]].
