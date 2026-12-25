# TP 17-05 — Transaction atomique

**Niveau :** Avancé · **Cours :** [[17 - SQL et SQLite avec Rust]]

## Problème
Réaliser deux insertions dans une transaction ; la seconde viole une contrainte `UNIQUE`. Vérifier le rollback.

## Préparation
1. Crée un projet autonome avec `cargo new tp_17_05`.
2. Ajoute les dépendances nécessaires : `cargo add rusqlite --features bundled`.
3. Exécute `cargo run` et complète par un test `cargo test` ou un `assert!`.

## Résultat attendu
Après échec volontaire, aucune insertion n’est conservée.

## Contraintes
- [ ] Le code compile et remplit le contrat attendu.
- [ ] Les données externes sont validées ; pas de concaténation de valeurs SQL.
- [ ] Les erreurs prévisibles sont traitées avec `Result` ou réponses HTTP appropriées.
- [ ] Un cas normal et un cas limite sont testés.
- [ ] Je suis capable d'expliquer mon choix d'API et le flux de données.

> [!tip] Indice méthodologique
> Commence par une version minimale, vérifie le résultat, puis ajoute les cas limites. Réfère-toi à [[17 - SQL et SQLite avec Rust]].

**Corrigé à consulter après ton essai :** [[Corrige 17-05 - Transaction atomique]] · [[17 - Index des TP]].
