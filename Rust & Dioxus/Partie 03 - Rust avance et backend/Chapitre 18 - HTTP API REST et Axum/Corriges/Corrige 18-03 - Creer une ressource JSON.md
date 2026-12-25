# Corrigé — TP 18-03 : Creer une ressource JSON

Énoncé : [[TP 18-03 - Creer une ressource JSON]] · Cours : [[18 - HTTP, API REST et Axum]]

## Dépendances
`cargo add axum`, `cargo add tokio --features full`, `cargo add serde --features derive`, `cargo add serde_json`.

## Solution de référence (`src/main.rs`)
```rust
use axum::{http::StatusCode,routing::post,Json,Router};
use serde::{Deserialize,Serialize};
#[derive(Deserialize)] struct NewTask{title:String}
#[derive(Serialize)] struct Task{id:u64,title:String}
async fn creer(Json(t):Json<NewTask>)->Result<(StatusCode,Json<Task>),StatusCode>{
 if t.title.trim().is_empty(){return Err(StatusCode::BAD_REQUEST);}
 Ok((StatusCode::CREATED,Json(Task{id:1,title:t.title})))
}
#[tokio::main]
async fn main()->Result<(),Box<dyn std::error::Error>>{
 let app=Router::new().route("/tasks",post(creer));
 let sock=tokio::net::TcpListener::bind("127.0.0.1:3000").await?;
 axum::serve(sock,app).await?;
 Ok(())
}
```

## Explication
Observe les extracteurs, le statut HTTP et le corps renvoyé. Teste les méthodes et chemins explicitement : la fonction Rust seule ne valide pas le routage.

## Résultat à vérifier
POST avec un titre valide renvoie 201 et le JSON créé ; titre blanc renvoie 400.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[18 - Index des TP]].
