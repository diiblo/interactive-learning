# TP 17-06 — Relier des tables

**Niveau :** Avancé · **Cours :** [[17 - SQL et SQLite avec Rust]]

## Problème
Créer catégories et tâches, déclarer une clé étrangère, insérer des données et effectuer une jointure.

## Préparation
1. Crée un projet autonome avec `cargo new tp_17_06`.
2. Ajoute les dépendances nécessaires : `cargo add rusqlite --features bundled`.
3. Exécute `cargo run` et complète par un test `cargo test` ou un `assert!`.

## Résultat attendu
La requête retourne seulement les tâches de la catégorie Rust.

## Contraintes
- [ ] Le code compile et remplit le contrat attendu.
- [ ] Les données externes sont validées ; pas de concaténation de valeurs SQL.
- [ ] Les erreurs prévisibles sont traitées avec `Result` ou réponses HTTP appropriées.
- [ ] Un cas normal et un cas limite sont testés.
- [ ] Je suis capable d'expliquer mon choix d'API et le flux de données.

> [!tip] Indice méthodologique
> Commence par une version minimale, vérifie le résultat, puis ajoute les cas limites. Réfère-toi à [[17 - SQL et SQLite avec Rust]].

**Corrigé à consulter après ton essai :** [[Corrige 17-06 - Relier des tables]] · [[17 - Index des TP]].
