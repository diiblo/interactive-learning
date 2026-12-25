# Corrigé — TP 16-03 : Lister des fichiers

Énoncé : [[TP 16-03 - Lister des fichiers]] · Cours : [[16 - Fichiers, JSON, Serde et configuration]]

## Dépendances
Bibliothèque standard, aucune dépendance.

## Solution de référence (`src/main.rs`)
```rust
use std::{fs, path::Path};
fn main() -> Result<(), Box<dyn std::error::Error>> {
    for entree in fs::read_dir(Path::new("."))? {
        let chemin = entree?.path();
        if chemin.is_file() { println!("{}", chemin.display()); }
    }
    Ok(())
}
```

## Explication
Observe la différence entre une erreur d’E/S et un échec de validation. Les données sauvegardées doivent être relues pour tester la persistance.

## Résultat à vérifier
Chaque chemin de fichier est affiché une fois ; les sous-dossiers sont ignorés.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[16 - Index des TP]].
