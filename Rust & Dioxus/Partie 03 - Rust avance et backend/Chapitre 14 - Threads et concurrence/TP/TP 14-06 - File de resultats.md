# TP 14-06 — File de resultats

**Niveau :** Avancé · **Chapitre :** [[14 - Threads, canaux et concurrence]] · **Environnement :** Rust stable et Cargo (bibliothèque standard)

## Énoncé
Créer quatre travailleurs qui envoient `(id, resultat)` sur un canal. Le consommateur rassemble les résultats dans une `HashMap` et vérifie les calculs sans supposer l’ordre.

## Résultat attendu
Les quatre résultats existent et chaque résultat vaut `id * id`.

## Travail demandé
1. Crée un projet `cargo new tp_14_06` ; prépare les dépendances si nécessaire.
2. Écris une première solution sans consulter le corrigé.
3. Teste le cas nominal et les cas limites pertinents.
4. Explique quelles garanties Rust t'apporte dans cette solution.

## Critères d'acceptation
- [ ] Le programme compile avec `cargo check` et s'exécute avec `cargo run`.
- [ ] Le résultat attendu est obtenu et vérifié par `assert_eq!` ou un test équivalent.
- [ ] Aucun usage injustifié de `unsafe`, d'un état global mutable ou de copies coûteuses.
- [ ] Les erreurs possibles sont explicitement traitées, selon la nature de l'exercice.

> [!tip] Indice
> Relis la section correspondante du [[14 - Threads, canaux et concurrence]] puis isole le cas minimal.

**Seulement après avoir essayé :** [[Corrige 14-06 - File de resultats]] · [[14 - Index des TP]].
