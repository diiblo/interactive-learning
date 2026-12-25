# Projet 02 — Pistes et correction

> [!warning] Ne pas lire avant d’avoir essayé le projet.

## Architecture suggérée
```text
src/
  main.rs       # arguments et affichage
  lib.rs        # API publique
  recherche.rs  # parcours récursif
```

## Pistes graduelles
1. `std::fs::read_dir` renvoie `io::Result<ReadDir>`.
2. Pour chaque entrée, vérifie `file_type()?.is_dir()` ; explore les dossiers avec une fonction récursive.
3. Un dossier peut être illisible : choisis si tu arrêtes avec `?` ou si tu journalises et continues. Documente la décision.
4. `path.file_name().and_then(|n| n.to_str())` est optionnel : certains noms ne sont pas représentables en UTF-8.
5. Pour les tests, crée une arborescence de test dans un répertoire temporaire ; assure-toi de ne pas supprimer un dossier existant.

## Solution de référence — cœur de recherche

`src/lib.rs` :
```rust
pub mod recherche;
```

`src/recherche.rs` :
```rust
use std::{fs, io, path::{Path, PathBuf}};

pub fn rechercher(racine: &Path, motif: &str) -> io::Result<Vec<PathBuf>> {
    let mut resultats = Vec::new();
    parcourir(racine, &motif.to_lowercase(), &mut resultats)?;
    resultats.sort();
    Ok(resultats)
}

fn parcourir(dossier: &Path, motif: &str, resultats: &mut Vec<PathBuf>) -> io::Result<()> {
    for entry in fs::read_dir(dossier)? {
        let entry = entry?;
        let kind = entry.file_type()?;
        let path = entry.path();
        if kind.is_dir() {
            parcourir(&path, motif, resultats)?;
        } else if kind.is_file() {
            let concorde = path.file_name()
                .map(|n| n.to_string_lossy().to_lowercase().contains(motif))
                .unwrap_or(false);
            if concorde { resultats.push(path); }
        }
    }
    Ok(())
}
```

`src/main.rs` (Cargo.toml : `name = "gestionnaire_fichiers"`) :
```rust
use std::{env, fs, path::Path, process};
use gestionnaire_fichiers::recherche::rechercher;

fn executer() -> std::io::Result<()> {
    let args: Vec<String> = env::args().collect();
    if args.len() < 3 { eprintln!("Usage: <liste|recherche> <dossier> [motif]"); return Ok(()); }
    let dossier = Path::new(&args[2]);
    match args[1].as_str() {
        "liste" => {
            for entry in fs::read_dir(dossier)? {
                let p = entry?.path();
                println!("{}", p.display());
            }
        }
        "recherche" if args.len() >= 4 => {
            for p in rechercher(dossier, &args[3])? {
                let taille = fs::metadata(&p)?.len();
                println!("{} ({} octets)", p.display(), taille);
            }
        }
        _ => eprintln!("Commande invalide"),
    }
    Ok(())
}
fn main() {
    if let Err(e) = executer() { eprintln!("Erreur : {e}"); process::exit(1); }
}
```

## Analyse critique de la solution
Cette correction de base **arrête** la recherche si elle rencontre un dossier illisible. Pour respecter strictement le critère « continuer selon le cas », améliore le parcours : collecte séparément les erreurs rencontrées et les résultats trouvés. Le code suit les liens symboliques comme fichiers sans récursion dans leurs cibles ; clarifier cette politique dans le README.

## Tests à compléter
- Le filtre doit ignorer la casse et chercher dans les sous-dossiers.
- Un chemin inexistant doit produire `Err` et non une panique.
- Tester un répertoire vide et un nom Unicode.

## Questions de revue
Pourquoi `fs::read_dir` nécessite-t-il `Result` ? Pourquoi le nom est-il converti via `to_string_lossy` ? Comment traiter de manière plus fine les erreurs d’accès individuelles ?
