# Projet 03 — API de gestion de tâches en Rust

> [!abstract] Mission
> Réaliser une API HTTP avec **Axum** et une base **SQLite**. Ce projet valide les chapitres 13 à 18, principalement [[16 - Fichiers, JSON, Serde et configuration]], [[17 - SQL et SQLite avec Rust]] et [[18 - HTTP, API REST et Axum]].

## Contexte
Tu développes le backend d'une application de suivi des études. Les utilisateurs pourront enregistrer leurs tâches ; l'interface Dioxus sera ajoutée dans les futurs lots.

## Modèle de données
Une tâche possède `id` (entier unique), `title` (texte non vide), `done` (booléen, false par défaut). Choisis et documente ton format d'ID.

## Routes obligatoires
| Méthode | Route | Comportement | Statut attendu |
|---|---|---|---|
| GET | `/health` | Répondre `OK` | 200 |
| GET | `/tasks` | Lister les tâches | 200 |
| GET | `/tasks/{id}` | Voir une tâche | 200 / 404 |
| POST | `/tasks` | Créer une tâche | 201 / 400 |
| PATCH | `/tasks/{id}` | Modifier le titre ou le statut | 200 / 400 / 404 |
| DELETE | `/tasks/{id}` | Supprimer une tâche | 204 / 404 |

## Contraintes techniques
- Rust stable, Axum, Tokio, Serde, SQLite (`rusqlite` ou bibliothèque justifiée).
- Base persistante après redémarrage ; migration du schéma au démarrage.
- SQL paramétré et erreurs SQLite transformées en réponses HTTP sans divulguer les détails internes.
- Architecture lisible : routes, validation, modèles, accès aux données séparés.
- Si tu utilises `rusqlite`, isole les opérations bloquantes (`spawn_blocking` ou worker/pool adapté).
- Configuration du chemin SQLite et du port par variables d'environnement ou configuration documentée.

## Étapes conseillées
1. Définir les modèles et les règles de validation.
2. Construire et tester le dépôt SQLite indépendamment du réseau.
3. Créer `GET /health`, puis `GET /tasks` et `POST /tasks`.
4. Ajouter lecture par ID, modification et suppression.
5. Ajouter tests, gestion d'erreurs et documentation.

## Critères d'acceptation
- [ ] `cargo fmt --check`, `cargo clippy` et `cargo test` passent.
- [ ] Toutes les routes et tous les statuts ci-dessus sont testés.
- [ ] Un titre vide ou composé d'espaces est rejeté.
- [ ] Les tâches persistent après arrêt/redémarrage.
- [ ] Une suppression inconnue répond 404.
- [ ] Les requêtes sont paramétrées, les exceptions internes ne sont pas exposées au client.

## Jeux d'essai
```http
POST /tasks
Content-Type: application/json

{"title":"Réviser ownership"}
```
```http
PATCH /tasks/1
Content-Type: application/json

{"done":true}
```

## Barème /100
- Endpoints et codes HTTP : 25 ; modèle et règles métier : 20 ; persistance/transactions : 20 ; tests : 20 ; organisation et documentation : 15.

**Après tentative :** [[Projet 03 - Pistes et solution de reference]].
