# Corrigé — TP 18-05 : Etat partage

Énoncé : [[TP 18-05 - Etat partage]] · Cours : [[18 - HTTP, API REST et Axum]]

## Dépendances
`cargo add axum`, `cargo add tokio --features full`, `cargo add serde --features derive`, `cargo add serde_json`.

## Solution de référence (`src/main.rs`)
```rust
use axum::{extract::State,routing::post,Router};
use std::sync::{Arc,Mutex};
#[derive(Clone)] struct AppState{counter:Arc<Mutex<u64>>}
async fn increment(State(s):State<AppState>)->Result<String,axum::http::StatusCode>{
 let mut n=s.counter.lock().map_err(|_|axum::http::StatusCode::INTERNAL_SERVER_ERROR)?;
 *n+=1;
 Ok(n.to_string())
}
#[tokio::main]
async fn main()->Result<(),Box<dyn std::error::Error>>{
 let state=AppState{counter:Arc::new(Mutex::new(0))};
 let app=Router::new().route("/counter",post(increment)).with_state(state);
 let sock=tokio::net::TcpListener::bind("127.0.0.1:3000").await?;
 axum::serve(sock,app).await?;
 Ok(())
}
```

## Explication
Observe les extracteurs, le statut HTTP et le corps renvoyé. Teste les méthodes et chemins explicitement : la fonction Rust seule ne valide pas le routage.

## Résultat à vérifier
Deux POST successifs renvoient 1 puis 2 ; pas de verrou détenu à travers `.await`.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[18 - Index des TP]].
