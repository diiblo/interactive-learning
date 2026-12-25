# Chapitre 18 — HTTP, API REST et Axum

> [!abstract] Objectif
> Exposer des ressources Rust via HTTP, organiser les routes et construire une API testable avec Axum.

**Prérequis :** [[15 - Async await et Tokio]], [[16 - Fichiers, JSON, Serde et configuration]], [[17 - SQL et SQLite avec Rust]].

## 1. Le modèle client–serveur
Un client envoie une **requête HTTP** à une adresse ; un serveur retourne une **réponse HTTP**. Une API REST expose des ressources (par exemple `/tasks`) via des méthodes :

| Méthode | Usage courant | Réponse typique |
|---|---|---|
| `GET /tasks` | Lire une collection | 200 |
| `GET /tasks/12` | Lire un élément | 200 ou 404 |
| `POST /tasks` | Créer | 201 |
| `PUT /tasks/12` | Remplacer un élément | 200 ou 204 |
| `PATCH /tasks/12` | Modifier partiellement | 200 ou 204 |
| `DELETE /tasks/12` | Supprimer | 204 ou 404 |

Les codes indiquent le résultat : `200 OK`, `201 Created`, `204 No Content`, `400 Bad Request`, `404 Not Found`, `409 Conflict`, `422 Unprocessable Content`, `500 Internal Server Error`. L'API doit distinguer une erreur du client d'une panne serveur.

## 2. Installer Axum
```bash
cargo new api_rust
cd api_rust
cargo add axum
cargo add tokio --features full
cargo add serde --features derive
cargo add serde_json
```

Exemple exécutable d'un serveur minimal :
```rust
use axum::{routing::get, Router};
#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let app = Router::new().route("/health", get(|| async { "OK" }));
    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000").await?;
    axum::serve(listener, app).await?;
    Ok(())
}
```
Teste avec `curl http://127.0.0.1:3000/health` (sous PowerShell, `curl.exe` évite un alias historique).

## 3. Routes et extracteurs
Axum fournit des extracteurs comme `Path`, `Query`, `Json` et `State`. Le serveur décode les paramètres ; tu dois ensuite **valider** les règles métier.
```rust
use axum::{extract::Path, routing::get, Router};
async fn detail(Path(id): Path<u64>) -> String { format!("Tâche {id}") }
fn routes() -> Router { Router::new().route("/tasks/{id}", get(detail)) }
```
Le format `{id}` correspond au routage Axum récent. Les paramètres de chemin restent des entrées non fiables, même quand leur type est vérifié.

## 4. JSON en entrée et sortie
```rust
use axum::{http::StatusCode, Json};
use serde::{Deserialize, Serialize};
#[derive(Deserialize)]
struct NewTask { title: String }
#[derive(Serialize)]
struct Task { id: u64, title: String }
async fn create(Json(input): Json<NewTask>) -> Result<(StatusCode, Json<Task>), StatusCode> {
    if input.title.trim().is_empty() { return Err(StatusCode::BAD_REQUEST); }
    Ok((StatusCode::CREATED, Json(Task { id: 1, title: input.title })))
}
```
L'extracteur JSON renvoie automatiquement une erreur appropriée pour certains contenus invalides. Une valeur JSON **syntaxiquement valide** peut rester invalide pour ton métier.

## 5. État partagé
L'extracteur `State` transmet un état partagé par l'application. Pour une démonstration :
```rust
use std::sync::{Arc, Mutex};
#[derive(Clone)]
struct AppState { counter: Arc<Mutex<u64>> }
```
C'est suffisant pour un compteur court, mais **ne conserve pas un `MutexGuard` standard à travers un `.await`**. Pour SQLite en production, sépare le travail bloquant (par exemple via `spawn_blocking`) de la tâche async, ou utilise un pool/dépôt conçu pour cela.

## 6. Gérer les erreurs
Convertis les erreurs métier en réponses lisibles. Par exemple, « tâche inexistante » → `404`, titre invalide → `400`, conflit de modification → `409`. Les détails internes de la base ne doivent pas fuiter dans un corps de réponse HTTP. Journalise les erreurs côté serveur avec un outil tel que `tracing`.

## 7. Tester et sécuriser
Teste la logique métier en fonctions pures, puis les routes en vérifiant les statuts et le JSON. Ne suppose pas qu'une API est sécurisée parce qu'elle écoute sur `localhost` : toute interface exposée doit valider ses entrées. Pour une mise en ligne : contrôle d'accès, limites de taille, CORS délibéré, HTTPS via infrastructure adaptée, configuration et secrets hors du dépôt.

## 8. Architecture progressive
```text
src/
  main.rs       # lancement et configuration
  routes.rs     # HTTP et sérialisation
  domain.rs     # modèles et règles métier
  repository.rs # SQLite et requêtes paramétrées
```
Pour une petite application, une structure simple et testée vaut mieux qu'une multiplication prématurée de couches.

### Vérifie ta compréhension
Qu'est-ce qui distingue `400` d'un `500` ? Pourquoi séparer la validation et la requête SQL ?

**Travaux :** [[18 - Index des TP]] · [[QCM Chapitre 18]] · [[Correspondances Chapitre 18]] · [[Projet 03 - API de gestion de taches]].

**Références :** [Axum](https://docs.rs/axum/) · [MDN HTTP](https://developer.mozilla.org/fr/docs/Web/HTTP).
