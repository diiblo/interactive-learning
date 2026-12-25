# Corrigé — TP 16-01 : Ecrire un journal

Énoncé : [[TP 16-01 - Ecrire un journal]] · Cours : [[16 - Fichiers, JSON, Serde et configuration]]

## Dépendances
Bibliothèque standard, aucune dépendance.

## Solution de référence (`src/main.rs`)
```rust
use std::fs;
fn main() -> Result<(), Box<dyn std::error::Error>> {
    fs::write("journal.txt", "lundi\nmardi\nmercredi\n")?;
    let contenu = fs::read_to_string("journal.txt")?;
    assert_eq!(contenu.lines().count(), 3);
    println!("{contenu}");
    Ok(())
}
```

## Explication
Observe la différence entre une erreur d’E/S et un échec de validation. Les données sauvegardées doivent être relues pour tester la persistance.

## Résultat à vérifier
Le texte lu contient trois lignes et les mots prévus.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[16 - Index des TP]].
