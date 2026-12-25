# Corrigé — TP 18-01 : Route de sante

Énoncé : [[TP 18-01 - Route de sante]] · Cours : [[18 - HTTP, API REST et Axum]]

## Dépendances
`cargo add axum`, `cargo add tokio --features full`, `cargo add serde --features derive`, `cargo add serde_json`.

## Solution de référence (`src/main.rs`)
```rust
use axum::{routing::get, Router};
#[tokio::main]
async fn main()->Result<(),Box<dyn std::error::Error>> {
 let app=Router::new().route("/health",get(||async{"OK"}));
 let sock=tokio::net::TcpListener::bind("127.0.0.1:3000").await?;
 axum::serve(sock,app).await?;
 Ok(())
}
```

## Explication
Observe les extracteurs, le statut HTTP et le corps renvoyé. Teste les méthodes et chemins explicitement : la fonction Rust seule ne valide pas le routage.

## Résultat à vérifier
La requête HTTP renvoie le statut 200 et le corps OK.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[18 - Index des TP]].
