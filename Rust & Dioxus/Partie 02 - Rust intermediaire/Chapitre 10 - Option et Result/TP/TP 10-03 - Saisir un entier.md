# TP 10-03 - Saisir un entier

**Niveau :** Intermédiaire · **Chapitre :** [[10 - Option, Result et gestion des erreurs]]

## Mission
Écrire `entier(&str) -> Result<i32, ParseIntError>` qui accepte des espaces autour du nombre.

## Conditions de réalisation
1. Crée un projet Cargo distinct (`cargo new tp_10_03`), puis travaille sans regarder le corrigé.
2. Écris le programme, exécute-le et explique les types de chaque fonction.
3. Ajoute un test normal et un test limite, puis lance `cargo fmt`, `cargo test` et `cargo clippy` si disponible.
4. Note les erreurs rencontrées et la manière dont tu les as résolues.

## Critères d’acceptation
`" 42 "` passe ; `"abc"` est une erreur.

## Indice progressif
Pense aux variantes de l’énumération et à match.

## Autoévaluation
- [ ] Mon code compile et s’exécute
- [ ] Les cas limites sont testés
- [ ] Je peux expliquer les emprunts et les erreurs éventuelles
- [ ] Je n’ai consulté la solution qu’après une tentative réelle

**Corrigé séparé :** [[Corrige 10-03 - Saisir un entier]].
