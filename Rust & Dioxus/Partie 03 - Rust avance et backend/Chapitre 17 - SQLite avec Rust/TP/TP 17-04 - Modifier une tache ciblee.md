# TP 17-04 — Modifier une tache ciblee

**Niveau :** Intermédiaire · **Cours :** [[17 - SQL et SQLite avec Rust]]

## Problème
Mettre à jour uniquement la tâche d’identifiant 2. Vérifier qu’une autre tâche n’a pas été modifiée.

## Préparation
1. Crée un projet autonome avec `cargo new tp_17_04`.
2. Ajoute les dépendances nécessaires : `cargo add rusqlite --features bundled`.
3. Exécute `cargo run` et complète par un test `cargo test` ou un `assert!`.

## Résultat attendu
La requête modifie exactement une ligne et préserve la tâche 1.

## Contraintes
- [ ] Le code compile et remplit le contrat attendu.
- [ ] Les données externes sont validées ; pas de concaténation de valeurs SQL.
- [ ] Les erreurs prévisibles sont traitées avec `Result` ou réponses HTTP appropriées.
- [ ] Un cas normal et un cas limite sont testés.
- [ ] Je suis capable d'expliquer mon choix d'API et le flux de données.

> [!tip] Indice méthodologique
> Commence par une version minimale, vérifie le résultat, puis ajoute les cas limites. Réfère-toi à [[17 - SQL et SQLite avec Rust]].

**Corrigé à consulter après ton essai :** [[Corrige 17-04 - Modifier une tache ciblee]] · [[17 - Index des TP]].
