# TP 06-04 — Contact facultatif

**Niveau :** Intermédiaire · **Chapitre :** [[06 - Structs, enums et methodes]]

## Situation et travail demandé
Modéliser un contact avec `nom: String` et `email: Option<String>`. Afficher « aucun email » quand il manque.

## Résultat attendu
Les deux cas `Some` et `None` sont traités sans panic.

## Méthode de travail
1. Reformuler le problème et prévoir le résultat sur papier.
2. Écrire une solution personnelle dans un projet Cargo (`src/main.rs`).
3. Vérifier avec `cargo check` puis lancer `cargo run`.
4. Tester au moins une entrée limite en plus du cas demandé.
5. Comparer les résultats attendus aux résultats obtenus.

## Pour aller plus loin
Ajouter un numéro de téléphone facultatif.

## Validation personnelle
- [ ] Mon programme compile.
- [ ] Le résultat attendu est obtenu.
- [ ] Un cas limite est testé.
- [ ] Je peux expliquer les choix de types et de fonctions.

> [!warning] Ne pas consulter avant d'avoir essayé
> [[Corrige 06-04 - Contact facultatif]]

Retour : [[06 - Index des TP]].
