# TP 10-06 - Pipeline de validation

**Niveau :** Avancé · **Chapitre :** [[10 - Option, Result et gestion des erreurs]]

## Mission
Recevoir une liste de textes et retourner `Result<Vec<i32>, ParseIntError>` ; une seule erreur doit faire échouer toute la conversion.

## Conditions de réalisation
1. Crée un projet Cargo distinct (`cargo new tp_10_06`), puis travaille sans regarder le corrigé.
2. Écris le programme, exécute-le et explique les types de chaque fonction.
3. Ajoute un test normal et un test limite, puis lance `cargo fmt`, `cargo test` et `cargo clippy` si disponible.
4. Note les erreurs rencontrées et la manière dont tu les as résolues.

## Critères d’acceptation
L’ordre est préservé ; une entrée invalide renvoie `Err`.

## Indice progressif
Pense aux variantes de l’énumération et à match.

## Autoévaluation
- [ ] Mon code compile et s’exécute
- [ ] Les cas limites sont testés
- [ ] Je peux expliquer les emprunts et les erreurs éventuelles
- [ ] Je n’ai consulté la solution qu’après une tentative réelle

**Corrigé séparé :** [[Corrige 10-06 - Pipeline de validation]].
