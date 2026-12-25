# TP 15-05 — Canal Tokio

**Niveau :** Avancé · **Chapitre :** [[15 - Async await et Tokio]] · **Environnement :** Tokio avec `cargo add tokio --features full`

## Énoncé
Faire envoyer les entiers 1,2,3 par une tâche Tokio via `tokio::sync::mpsc`. Le consommateur additionne toutes les valeurs jusqu’à fermeture du canal.

## Résultat attendu
La somme finale vaut 6.

## Travail demandé
1. Crée un projet `cargo new tp_15_05` ; prépare les dépendances si nécessaire.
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

**Seulement après avoir essayé :** [[Corrige 15-05 - Canal Tokio]] · [[15 - Index des TP]].
