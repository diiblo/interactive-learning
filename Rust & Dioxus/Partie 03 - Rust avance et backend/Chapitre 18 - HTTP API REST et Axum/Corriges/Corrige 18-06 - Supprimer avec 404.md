# Corrigé — TP 18-06 : Supprimer avec 404

Énoncé : [[TP 18-06 - Supprimer avec 404]] · Cours : [[18 - HTTP, API REST et Axum]]

## Dépendances
`cargo add axum`, `cargo add tokio --features full`, `cargo add serde --features derive`, `cargo add serde_json`.

## Solution de référence (`src/main.rs`)
```rust
use axum::{extract::{Path,State},http::StatusCode,routing::delete,Router};
use std::sync::{Arc,Mutex};
#[derive(Clone)]struct AppState{ids:Arc<Mutex<Vec<u64>>>}
async fn supprimer(Path(id):Path<u64>,State(s):State<AppState>)->StatusCode{
 let Ok(mut ids)=s.ids.lock() else {return StatusCode::INTERNAL_SERVER_ERROR;};
 if let Some(pos)=ids.iter().position(|v|*v==id){ids.remove(pos);StatusCode::NO_CONTENT}
 else {StatusCode::NOT_FOUND}
}
#[tokio::main]
async fn main()->Result<(),Box<dyn std::error::Error>>{
 let state=AppState{ids:Arc::new(Mutex::new(vec![1,2]))};
 let app=Router::new().route("/tasks/{id}",delete(supprimer)).with_state(state);
 let sock=tokio::net::TcpListener::bind("127.0.0.1:3000").await?;
 axum::serve(sock,app).await?;
 Ok(())
}
```

## Explication
Observe les extracteurs, le statut HTTP et le corps renvoyé. Teste les méthodes et chemins explicitement : la fonction Rust seule ne valide pas le routage.

## Résultat à vérifier
DELETE /tasks/1 → 204, puis le même DELETE → 404.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[18 - Index des TP]].
