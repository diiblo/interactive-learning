# TP 12-06 - Importer des valeurs valides

**Niveau :** Avancé · **Chapitre :** [[12 - Iterateurs et closures]]

## Mission
Convertir une liste de chaînes en `Result<Vec<i32>, ParseIntError>` puis ne conserver que les entiers positifs. Interrompre au premier texte invalide.

## Conditions de réalisation
1. Crée un projet Cargo distinct (`cargo new tp_12_06`), puis travaille sans regarder le corrigé.
2. Écris le programme, exécute-le et explique les types de chaque fonction.
3. Ajoute un test normal et un test limite, puis lance `cargo fmt`, `cargo test` et `cargo clippy` si disponible.
4. Note les erreurs rencontrées et la manière dont tu les as résolues.

## Critères d’acceptation
`["2","-1","5"]` donne `[2,5]` ; `"non"` renvoie une erreur.

## Indice progressif
Cherche les adaptateurs et consommateurs d’itérateur.

## Autoévaluation
- [ ] Mon code compile et s’exécute
- [ ] Les cas limites sont testés
- [ ] Je peux expliquer les emprunts et les erreurs éventuelles
- [ ] Je n’ai consulté la solution qu’après une tentative réelle

**Corrigé séparé :** [[Corrige 12-06 - Importer des valeurs valides]].
