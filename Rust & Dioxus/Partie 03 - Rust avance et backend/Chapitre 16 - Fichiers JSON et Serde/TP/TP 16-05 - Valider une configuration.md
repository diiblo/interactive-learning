# TP 16-05 — Valider une configuration

**Niveau :** Avancé · **Cours :** [[16 - Fichiers, JSON, Serde et configuration]]

## Problème
Lire une configuration JSON avec un port par défaut, puis rejeter les ports interdits par la règle métier (> 0).

## Préparation
1. Crée un projet autonome avec `cargo new tp_16_05`.
2. Ajoute les dépendances nécessaires : `cargo add serde --features derive` et `cargo add serde_json`.
3. Exécute `cargo run` et complète par un test `cargo test` ou un `assert!`.

## Résultat attendu
`{}` donne le port 3000 ; `{"port":0}` est refusé.

## Contraintes
- [ ] Le code compile et remplit le contrat attendu.
- [ ] Les données externes sont validées ; pas de concaténation de valeurs SQL.
- [ ] Les erreurs prévisibles sont traitées avec `Result` ou réponses HTTP appropriées.
- [ ] Un cas normal et un cas limite sont testés.
- [ ] Je suis capable d'expliquer mon choix d'API et le flux de données.

> [!tip] Indice méthodologique
> Commence par une version minimale, vérifie le résultat, puis ajoute les cas limites. Réfère-toi à [[16 - Fichiers, JSON, Serde et configuration]].

**Corrigé à consulter après ton essai :** [[Corrige 16-05 - Valider une configuration]] · [[16 - Index des TP]].
