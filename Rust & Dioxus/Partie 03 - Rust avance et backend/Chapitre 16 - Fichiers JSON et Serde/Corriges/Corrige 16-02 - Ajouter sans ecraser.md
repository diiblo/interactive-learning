# Corrigé — TP 16-02 : Ajouter sans ecraser

Énoncé : [[TP 16-02 - Ajouter sans ecraser]] · Cours : [[16 - Fichiers, JSON, Serde et configuration]]

## Dépendances
Bibliothèque standard, aucune dépendance.

## Solution de référence (`src/main.rs`)
```rust
use std::{fs::{self, OpenOptions}, io::Write};
fn main() -> Result<(), Box<dyn std::error::Error>> {
    fs::write("journal.txt", "premier\n")?;
    let mut f = OpenOptions::new().append(true).open("journal.txt")?;
    writeln!(f, "second")?;
    let s = fs::read_to_string("journal.txt")?;
    assert_eq!(s, "premier\nsecond\n");
    Ok(())
}
```

## Explication
Observe la différence entre une erreur d’E/S et un échec de validation. Les données sauvegardées doivent être relues pour tester la persistance.

## Résultat à vérifier
Les deux messages sont présents, dans le bon ordre.

## Pour aller plus loin
1. Modifie les données d'entrée et reproduis un cas d'erreur.
2. Ajoute un test automatisé ou un script de vérification.
3. Explique quelle partie du programme devra évoluer si les données viennent d'un autre support.

**Retour aux TP :** [[16 - Index des TP]].
