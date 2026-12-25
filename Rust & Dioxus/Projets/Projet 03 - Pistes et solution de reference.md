# Projet 03 — Pistes et solution de référence

**Énoncé :** [[Projet 03 - API de gestion de taches]]. Consulte cette note après ta propre tentative.

## 1. Architecture conseillée
```text
api_tasks/
  Cargo.toml
  src/
    main.rs          # écoute HTTP et état
    domain.rs        # Task, NewTask, PatchTask, validation
    repository.rs    # SQLite et SQL paramétré
    routes.rs        # handlers et réponses HTTP
  tests/
    api.rs           # cas de succès et d'échec
```

## 2. Installation
```bash
cargo new api_tasks
cd api_tasks
cargo add axum
cargo add tokio --features full
cargo add serde --features derive
cargo add serde_json
cargo add rusqlite --features bundled
```

## 3. Point de départ exécutable : dépôt SQLite
Pour éviter de masquer la gestion async derrière un gros code, commence par ce dépôt **synchrone**, testé en mémoire ; intègre ensuite son exécution dans un `spawn_blocking` depuis les handlers.

```rust
use rusqlite::{params, Connection, OptionalExtension, Result};

#[derive(Debug, PartialEq)]
struct Task { id: i64, title: String, done: bool }

fn schema(db: &Connection) -> Result<()> {
    db.execute_batch("CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL CHECK(length(trim(title)) > 0),
        done INTEGER NOT NULL DEFAULT 0 CHECK(done IN (0,1))
    );")
}
fn create(db: &Connection, title: &str) -> Result<i64> {
    db.execute("INSERT INTO tasks(title) VALUES (?1)", params![title])?;
    Ok(db.last_insert_rowid())
}
fn find(db: &Connection, id: i64) -> Result<Option<Task>> {
    db.query_row("SELECT id, title, done FROM tasks WHERE id=?1", params![id], |r| {
        Ok(Task { id: r.get(0)?, title: r.get(1)?, done: r.get::<_, i64>(2)? == 1 })
    }).optional()
}
fn main() -> Result<()> {
    let db=Connection::open_in_memory()?;
    schema(&db)?;
    let id=create(&db,"Réviser Rust")?;
    assert_eq!(find(&db,id)?.unwrap().title,"Réviser Rust");
    Ok(())
}
```

## 4. Adapter aux handlers HTTP
Ne passe pas un `Connection` local directement à des handlers partagés. L'état peut contenir un chemin de base possédé (`PathBuf`) ; ouvre une connexion dans un **`tokio::task::spawn_blocking`**, puis effectue le travail SQL dans cette closure. Pour une application réelle, un pool dédié est également pertinent. Réduis la durée de chaque transaction.

Exemple de squelette pour la lecture, à intégrer avec `find` dans `repository.rs` :
```rust
// Dans un handler qui reçoit `State(state): State<AppState>` et `Path(id): Path<i64>` :
let chemin = state.db_path.clone();
let task = tokio::task::spawn_blocking(move || -> rusqlite::Result<Option<Task>> {
    let db = rusqlite::Connection::open(chemin)?;
    find(&db, id)
}).await.map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
  .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
let task = task.ok_or(StatusCode::NOT_FOUND)?;
```

Ce bloc **illustre** l'intégration à un handler existant : il ne constitue pas à lui seul un fichier complet. Ajoute les imports `Path`, `State`, `StatusCode`, les types `AppState` et `Task`, et une réponse `Json` adaptée. Ne transforme pas les erreurs SQL en 404.

## 5. Contrat pour les réponses
- `POST /tasks` : `201` + `Json<Task>` ; si le titre est vide ou blanc : `400`.
- `GET /tasks/{id}` : `200` + `Json<Task>` ; absent : `404`.
- `PATCH /tasks/{id}` : patch partiel, valide titre et statut ; absent : `404`.
- `DELETE /tasks/{id}` : vérifier le nombre de lignes supprimées ; `204` si une ligne, sinon `404`.

## 6. Tests minimum
- Créer puis lire ; conserver la même valeur ; modification puis relecture ; suppression puis 404.
- Envoyer un titre avec apostrophe (`l'ownership`) pour vérifier le paramétrage SQL.
- Relancer le serveur et vérifier la persistance sur un fichier SQLite.
- Forcer une erreur SQLite et confirmer un `500` sans fuite de détails.

## 7. Pistes d'amélioration
Ajoute pagination, tri, filtres `done`, migration de schéma et mesures de performances. Attention : l'authentification sera traitée dans un chapitre ultérieur ; ce projet local **n'est pas destiné à être exposé sur Internet sans contrôles supplémentaires**.
