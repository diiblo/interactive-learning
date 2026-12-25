# TP 11-06 - Bibliothèque Cargo

**Niveau :** Avancé · **Chapitre :** [[11 - Modules, crates et organisation du code]]

## Mission
Créer un package `carnet` avec `src/lib.rs`, `src/contact.rs`, `src/main.rs` ; exposer `Contact::nouveau` et ajouter un test dans la bibliothèque.

## Conditions de réalisation
1. Crée un projet Cargo distinct (`cargo new tp_11_06`), puis travaille sans regarder le corrigé.
2. Écris le programme, exécute-le et explique les types de chaque fonction.
3. Ajoute un test normal et un test limite, puis lance `cargo fmt`, `cargo test` et `cargo clippy` si disponible.
4. Note les erreurs rencontrées et la manière dont tu les as résolues.

## Critères d’acceptation
`cargo test` et `cargo run` passent ; `main.rs` utilise l’API de la bibliothèque.

## Indice progressif
Regarde la visibilité et le chemin de module.

## Autoévaluation
- [ ] Mon code compile et s’exécute
- [ ] Les cas limites sont testés
- [ ] Je peux expliquer les emprunts et les erreurs éventuelles
- [ ] Je n’ai consulté la solution qu’après une tentative réelle

**Corrigé séparé :** [[Corrige 11-06 - Bibliothèque Cargo]].
