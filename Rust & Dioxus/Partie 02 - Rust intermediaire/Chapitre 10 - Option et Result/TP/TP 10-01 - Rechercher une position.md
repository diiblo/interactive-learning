# TP 10-01 - Rechercher une position

**Niveau :** Débutant · **Chapitre :** [[10 - Option, Result et gestion des erreurs]]

## Mission
Écrire `position(&[i32], i32) -> Option<usize>` et distinguer une valeur absente d’une valeur à l’indice zéro.

## Conditions de réalisation
1. Crée un projet Cargo distinct (`cargo new tp_10_01`), puis travaille sans regarder le corrigé.
2. Écris le programme, exécute-le et explique les types de chaque fonction.
3. Ajoute un test normal et un test limite, puis lance `cargo fmt`, `cargo test` et `cargo clippy` si disponible.
4. Note les erreurs rencontrées et la manière dont tu les as résolues.

## Critères d’acceptation
`Some(0)` pour le premier élément ; `None` si absent.

## Indice progressif
Pense aux variantes de l’énumération et à match.

## Autoévaluation
- [ ] Mon code compile et s’exécute
- [ ] Les cas limites sont testés
- [ ] Je peux expliquer les emprunts et les erreurs éventuelles
- [ ] Je n’ai consulté la solution qu’après une tentative réelle

**Corrigé séparé :** [[Corrige 10-01 - Rechercher une position]].
