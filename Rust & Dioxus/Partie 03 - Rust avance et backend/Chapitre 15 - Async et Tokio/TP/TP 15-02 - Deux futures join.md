# TP 15-02 — Deux futures join

**Niveau :** Débutant · **Chapitre :** [[15 - Async await et Tokio]] · **Environnement :** Tokio avec `cargo add tokio --features full`

## Énoncé
Créer deux fonctions asynchrones renvoyant 10 et 20 après une attente ; utiliser `tokio::join!` et vérifier la somme.

## Résultat attendu
La somme vaut 30.

## Travail demandé
1. Crée un projet `cargo new tp_15_02` ; prépare les dépendances si nécessaire.
2. Écris une première solution sans consulter le corrigé.
3. Teste le cas nominal et les cas limites pertinents.
4. Explique quelles garanties Rust t'apporte dans cette solution.

## Critères d'acceptation
- [ ] Le programme compile avec `cargo check` et s'exécute avec `cargo run`.
- [ ] Le résultat attendu est obtenu et vérifié par `assert_eq!` ou un test équivalent.
- [ ] Aucun usage injustifié de `unsafe`, d'un état global mutable ou de copies coûteuses.
- [ ] Les erreurs possibles sont explicitement traitées, selon la nature de l'exercice.

> [!tip] Indice
> Relis la section correspondante du [[15 - Async await et Tokio]] puis isole le cas minimal.

**Seulement après avoir essayé :** [[Corrige 15-02 - Deux futures join]] · [[15 - Index des TP]].
