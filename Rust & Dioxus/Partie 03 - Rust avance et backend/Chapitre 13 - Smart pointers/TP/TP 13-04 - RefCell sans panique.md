# TP 13-04 — RefCell sans panique

**Niveau :** Intermédiaire · **Chapitre :** [[13 - Smart pointers Box Rc Arc RefCell Mutex]] · **Environnement :** Rust stable et Cargo (bibliothèque standard)

## Énoncé
Écrire une fonction qui tente d’emprunter mutuellement un `RefCell<i32>` avec `try_borrow_mut()`, et renvoie `Result<(), String>` au lieu de paniquer. Tester l’erreur en gardant un emprunt actif.

## Résultat attendu
Une tentative incompatible renvoie `Err`.

## Travail demandé
1. Crée un projet `cargo new tp_13_04` ; prépare les dépendances si nécessaire.
2. Écris une première solution sans consulter le corrigé.
3. Teste le cas nominal et les cas limites pertinents.
4. Explique quelles garanties Rust t'apporte dans cette solution.

## Critères d'acceptation
- [ ] Le programme compile avec `cargo check` et s'exécute avec `cargo run`.
- [ ] Le résultat attendu est obtenu et vérifié par `assert_eq!` ou un test équivalent.
- [ ] Aucun usage injustifié de `unsafe`, d'un état global mutable ou de copies coûteuses.
- [ ] Les erreurs possibles sont explicitement traitées, selon la nature de l'exercice.

> [!tip] Indice
> Relis la section correspondante du [[13 - Smart pointers Box Rc Arc RefCell Mutex]] puis isole le cas minimal.

**Seulement après avoir essayé :** [[Corrige 13-04 - RefCell sans panique]] · [[13 - Index des TP]].
