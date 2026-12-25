# Corrigé — TP 16-06 : Sauvegarde temporaire

Énoncé : [[TP 16-06 - Sauvegarde temporaire]] · Cours : [[16 - Fichiers, JSON, Serde et configuration]]

## Dépendances
Bibliothèque standard, aucune dépendance.

## Solution de référence (`src/main.rs`)
```rust
use std::{fs, path::Path};
fn sauvegarder(chemin:&Path, json:&str)->std::io::Result<()> {
    let temporaire=chemin.with_extension("tmp");
    fs::write(&temporaire,json)?;
    fs::rename(&temporaire,chemin)?;
    Ok(())
}
fn main()->Result<(),Box<dyn std::error::Error>>{
    let chemin=Path::new("data.json");
    sauvegarder(chemin,r#"{"version":1}"#)?;
    let lu=fs::read_to_string(chemin)?;
    assert_eq!(lu,r#"{"version":1}"#);
    Ok(())
}
```

## Explication
Observe la différence entre une erreur d’E/S et un échec de validation. Les données sauvegardées doivent être relues pour tester la persistance.

## Résultat à vérifier
Une relecture retrouve les données attendues ; aucune écriture partielle volontaire.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[16 - Index des TP]].
