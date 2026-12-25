# TP 16-03 — Lister des fichiers

**Niveau :** Intermédiaire · **Cours :** [[16 - Fichiers, JSON, Serde et configuration]]

## Problème
Afficher les seuls fichiers d’un répertoire en utilisant `read_dir` et `Path::is_file`.

## Préparation
1. Crée un projet autonome avec `cargo new tp_16_03`.
2. Ajoute les dépendances nécessaires : Bibliothèque standard, aucune dépendance.
3. Exécute `cargo run` et complète par un test `cargo test` ou un `assert!`.

## Résultat attendu
Chaque chemin de fichier est affiché une fois ; les sous-dossiers sont ignorés.

## Contraintes
- [ ] Le code compile et remplit le contrat attendu.
- [ ] Les données externes sont validées ; pas de concaténation de valeurs SQL.
- [ ] Les erreurs prévisibles sont traitées avec `Result` ou réponses HTTP appropriées.
- [ ] Un cas normal et un cas limite sont testés.
- [ ] Je suis capable d'expliquer mon choix d'API et le flux de données.

> [!tip] Indice méthodologique
> Commence par une version minimale, vérifie le résultat, puis ajoute les cas limites. Réfère-toi à [[16 - Fichiers, JSON, Serde et configuration]].

**Corrigé à consulter après ton essai :** [[Corrige 16-03 - Lister des fichiers]] · [[16 - Index des TP]].
