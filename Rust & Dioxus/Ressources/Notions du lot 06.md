# Mémo — Lot 06

| Objectif | Solution |
|---|---|
| Lire/écrire du texte | `std::fs` |
| Manipuler les chemins | `Path`, `PathBuf` |
| Sérialiser un modèle | `serde::{Serialize, Deserialize}` |
| Lire/écrire du JSON | `serde_json` |
| Ouvrir une base SQLite | `rusqlite::Connection` |
| Éviter l'injection SQL | Requêtes paramétrées `params![]` |
| Garantir un ensemble d'écritures | Transaction SQL |
| Créer des routes HTTP | `axum::Router` |
| Extraire du JSON HTTP | `axum::Json` |
| Partager un état | `axum::extract::State` |

**Réflexes :** valider les entrées, éviter les `unwrap` sur les données externes, tester les erreurs, ne pas bloquer l'exécuteur Tokio avec des opérations de longue durée.

**Cours :** [[16 - Fichiers, JSON, Serde et configuration]] · [[17 - SQL et SQLite avec Rust]] · [[18 - HTTP, API REST et Axum]].
