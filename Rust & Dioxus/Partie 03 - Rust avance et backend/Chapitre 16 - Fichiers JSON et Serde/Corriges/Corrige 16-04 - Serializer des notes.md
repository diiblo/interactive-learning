# Corrigé — TP 16-04 : Serializer des notes

Énoncé : [[TP 16-04 - Serializer des notes]] · Cours : [[16 - Fichiers, JSON, Serde et configuration]]

## Dépendances
`cargo add serde --features derive` et `cargo add serde_json`.

## Solution de référence (`src/main.rs`)
```rust
use serde::{Serialize, Deserialize};
#[derive(Debug, PartialEq, Serialize, Deserialize)]
struct Note { id:u32, titre:String, terminee:bool }
fn main() -> Result<(), Box<dyn std::error::Error>> {
    let notes=vec![Note{id:1,titre:"Rust".into(),terminee:false}];
    let data=serde_json::to_string_pretty(&notes)?;
    std::fs::write("notes.json", data)?;
    let lues:Vec<Note>=serde_json::from_str(&std::fs::read_to_string("notes.json")?)?;
    assert_eq!(notes,lues);
    Ok(())
}
```

## Explication
Observe la différence entre une erreur d’E/S et un échec de validation. Les données sauvegardées doivent être relues pour tester la persistance.

## Résultat à vérifier
La liste restaurée égale la liste d’origine.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[16 - Index des TP]].
