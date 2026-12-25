# Évaluation — Lot 06 (100 points)

**Cours :** [[16 - Fichiers, JSON, Serde et configuration]] · [[17 - SQL et SQLite avec Rust]] · [[18 - HTTP, API REST et Axum]]

## A — Questions (30 points)
1. Dans quel cas faut-il éviter `fs::write` ? (5)
2. Différencie `Serialize` de `Deserialize`, avec un exemple (5).
3. Explique pourquoi Serde ne remplace pas une validation métier (5).
4. Présente trois contraintes de table SQL et leur utilité (5).
5. Explique les requêtes paramétrées et les injections SQL (5).
6. Donne les méthodes et codes HTTP pour lire, créer et supprimer (5).

## B — Exercices (70 points)
1. **20 pts** — Lire un fichier JSON, le convertir en `Vec<Task>` et signaler les erreurs sans `unwrap`.
2. **20 pts** — Créer deux tables liées, insérer des données et interroger via `JOIN` ; démontrer une transaction annulée.
3. **30 pts** — Implémenter une API `GET /tasks`, `POST /tasks` et `GET /health` ; tester les statuts, le JSON et un titre invalide.

## Barème commun
- Exactitude du comportement et tests : 40 points.
- Validation, paramètres SQL et traitement des erreurs : 30 points.
- Structure, lisibilité et choix techniques : 20 points.
- Explication de tes décisions : 10 points.

> [!warning] Ne lis pas les corrigés des TP pendant cette évaluation.
