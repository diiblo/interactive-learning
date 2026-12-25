# TP 06-06 — Bibliothèque à états

**Niveau :** Avancé · **Chapitre :** [[06 - Structs, enums et methodes]]

## Situation et travail demandé
Définir un `enum Statut { Disponible, Emprunte { par: String } }`, un `struct Livre` et deux méthodes `emprunter` et `rendre`. Interdire un second emprunt.

## Résultat attendu
Un emprunt réussi passe l’état à Emprunte ; un second renvoie false ; le retour rend le livre disponible.

## Méthode de travail
1. Reformuler le problème et prévoir le résultat sur papier.
2. Écrire une solution personnelle dans un projet Cargo (`src/main.rs`).
3. Vérifier avec `cargo check` puis lancer `cargo run`.
4. Tester au moins une entrée limite en plus du cas demandé.
5. Comparer les résultats attendus aux résultats obtenus.

## Pour aller plus loin
Ajouter une méthode qui affiche le nom de l’emprunteur courant.

## Validation personnelle
- [ ] Mon programme compile.
- [ ] Le résultat attendu est obtenu.
- [ ] Un cas limite est testé.
- [ ] Je peux expliquer les choix de types et de fonctions.

> [!warning] Ne pas consulter avant d'avoir essayé
> [[Corrige 06-06 - Bibliothèque à états]]

Retour : [[06 - Index des TP]].
