# Corrigé — TP 18-04 : Filtrer une collection

Énoncé : [[TP 18-04 - Filtrer une collection]] · Cours : [[18 - HTTP, API REST et Axum]]

## Dépendances
`cargo add axum`, `cargo add tokio --features full`, `cargo add serde --features derive`, `cargo add serde_json`.

## Solution de référence (`src/main.rs`)
```rust
use axum::{extract::Query,routing::get,Json,Router};
use serde::{Deserialize,Serialize};
#[derive(Deserialize)] struct Filtre{done:Option<bool>}
#[derive(Serialize,Clone)] struct Task{id:u64,done:bool}
async fn liste(Query(f):Query<Filtre>)->Json<Vec<Task>>{
 let tasks=[Task{id:1,done:true},Task{id:2,done:false}];
 Json(tasks.into_iter().filter(|t|f.done.is_none_or(|d|t.done==d)).collect())
}
#[tokio::main]
async fn main()->Result<(),Box<dyn std::error::Error>>{
 let app=Router::new().route("/tasks",get(liste));
 let sock=tokio::net::TcpListener::bind("127.0.0.1:3000").await?;
 axum::serve(sock,app).await?;
 Ok(())
}
```

## Explication
Observe les extracteurs, le statut HTTP et le corps renvoyé. Teste les méthodes et chemins explicitement : la fonction Rust seule ne valide pas le routage.

## Résultat à vérifier
Sans filtre la réponse contient deux tâches ; avec done=true une seule.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[18 - Index des TP]].
