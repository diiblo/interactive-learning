# TP 06-05 — Panier de commandes

**Niveau :** Avancé · **Chapitre :** [[06 - Structs, enums et methodes]]

## Situation et travail demandé
Créer `Article { nom: String, prix_centimes: u32, quantite: u32 }` et `Panier` contenant un `Vec<Article>`. Ajouter une méthode `total() -> u64`.

## Résultat attendu
2 produits à 150 et 3 à 200 donnent 900 centimes.

## Méthode de travail
1. Reformuler le problème et prévoir le résultat sur papier.
2. Écrire une solution personnelle dans un projet Cargo (`src/main.rs`).
3. Vérifier avec `cargo check` puis lancer `cargo run`.
4. Tester au moins une entrée limite en plus du cas demandé.
5. Comparer les résultats attendus aux résultats obtenus.

## Pour aller plus loin
Ajouter une méthode qui affiche le nom et la quantité de chaque article.

## Validation personnelle
- [ ] Mon programme compile.
- [ ] Le résultat attendu est obtenu.
- [ ] Un cas limite est testé.
- [ ] Je peux expliquer les choix de types et de fonctions.

> [!warning] Ne pas consulter avant d'avoir essayé
> [[Corrige 06-05 - Panier de commandes]]

Retour : [[06 - Index des TP]].
