# Corrigé — TP 16-05 : Valider une configuration

Énoncé : [[TP 16-05 - Valider une configuration]] · Cours : [[16 - Fichiers, JSON, Serde et configuration]]

## Dépendances
`cargo add serde --features derive` et `cargo add serde_json`.

## Solution de référence (`src/main.rs`)
```rust
use serde::Deserialize;
#[derive(Deserialize)]
struct Config { #[serde(default="defaut")] port: u16 }
fn defaut()->u16 {3000}
fn valider(c: Config)->Result<u16,String>{if c.port==0{Err("port nul".into())}else{Ok(c.port)}}
fn main()->Result<(),Box<dyn std::error::Error>>{
 let a:Config=serde_json::from_str("{}")?;
 assert_eq!(valider(a)?,3000);
 let b:Config=serde_json::from_str(r#"{"port":0}"#)?;
 assert!(valider(b).is_err());
 Ok(())
}
```

## Explication
Observe la différence entre une erreur d’E/S et un échec de validation. Les données sauvegardées doivent être relues pour tester la persistance.

## Résultat à vérifier
`{}` donne le port 3000 ; `{"port":0}` est refusé.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[16 - Index des TP]].
