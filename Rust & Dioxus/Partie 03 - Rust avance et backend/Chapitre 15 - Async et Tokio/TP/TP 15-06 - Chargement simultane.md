# TP 15-06 — Chargement simultane

**Niveau :** Avancé · **Chapitre :** [[15 - Async await et Tokio]] · **Environnement :** Tokio avec `cargo add tokio --features full`

## Énoncé
Simuler trois téléchargements avec `sleep` et `Result<u32, String>`. Lancer trois futures avec `join!`, collecter les erreurs et calculer la somme uniquement lorsque les trois opérations réussissent.

## Résultat attendu
Pour 10, 20, 30 la somme vaut 60 ; une valeur 0 provoque une erreur métier.

## Travail demandé
1. Crée un projet `cargo new tp_15_06` ; prépare les dépendances si nécessaire.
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

**Seulement après avoir essayé :** [[Corrige 15-06 - Chargement simultane]] · [[15 - Index des TP]].
