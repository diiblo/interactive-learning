# Chapitre 16 — Fichiers, JSON, Serde et configuration

> [!abstract] Objectif
> Construire une application capable de lire, écrire, valider et sauvegarder des données sans les perdre.

**Prérequis :** [[10 - Option, Result et gestion des erreurs]], [[11 - Modules, crates et organisation du code]], [[15 - Async await et Tokio]]. **Suite :** [[17 - SQL et SQLite avec Rust]].

## 1. Les chemins et les fichiers
La bibliothèque standard fournit `std::path::{Path, PathBuf}` pour manipuler les chemins et `std::fs` pour les opérations synchrones. Préfère `Path` aux concaténations manuelles utilisant `/` ou `\\` : la bibliothèque gère les séparateurs du système.

```rust
use std::{fs, path::Path};
fn main() -> Result<(), Box<dyn std::error::Error>> {
    let chemin = Path::new("notes.txt");
    fs::write(chemin, "Rust\nDioxus\n")?;
    let contenu = fs::read_to_string(chemin)?;
    println!("{contenu}");
    Ok(())
}
```
`fs::write` remplace le fichier existant : une opération dangereuse si l'utilisateur pensait ajouter du texte. Pour ajouter, ouvre avec `OpenOptions::new().append(true).create(true)`, puis `write_all`. Pour des fichiers volumineux, lis en flux via `BufReader` plutôt que de tout charger.

## 2. La différence entre erreurs et absences
Un fichier absent n'est pas un texte vide. `read_to_string` renvoie `Result<String, io::Error>`. Utilise `?` pour propager une erreur vers une fonction qui retourne `Result` ; remplace `unwrap` par un traitement explicite lorsque l'échec est normal.

```rust
use std::{fs, io};
fn charger(chemin: &str) -> io::Result<String> {
    match fs::read_to_string(chemin) {
        Ok(s) => Ok(s),
        Err(e) if e.kind() == io::ErrorKind::NotFound => Ok(String::new()),
        Err(e) => Err(e),
    }
}
```
Cette politique *fichier absent = liste initialement vide* peut être bonne pour un premier lancement, mais **pas** pour une base de données perdue. Documente toujours ta décision.

## 3. Les formats CSV et JSON
CSV décrit des enregistrements tabulaires ; JSON représente des objets, tableaux, nombres et textes. Un fichier JSON ne remplace pas une vraie base de données pour les accès concurrents, les relations ou les transactions. Pour un programme local, il suffit souvent.

Crée un projet puis ajoute :
```bash
cargo add serde --features derive
cargo add serde_json
```

```rust
use serde::{Deserialize, Serialize};
#[derive(Debug, Serialize, Deserialize, PartialEq)]
struct Note { id: u32, titre: String, terminee: bool }
fn main() -> Result<(), Box<dyn std::error::Error>> {
    let notes = vec![Note { id: 1, titre: "Rust".into(), terminee: false }];
    let json = serde_json::to_string_pretty(&notes)?;
    std::fs::write("notes.json", json)?;
    let lues: Vec<Note> = serde_json::from_str(&std::fs::read_to_string("notes.json")?)?;
    assert_eq!(notes, lues);
    Ok(())
}
```
`Serialize` convertit une valeur Rust vers un format de données ; `Deserialize` construit une valeur Rust depuis ce format. Les champs manquants ou de mauvais type peuvent provoquer une erreur de désérialisation ; c'est utile pour détecter une entrée malformée.

## 4. Validation et compatibilité
La désérialisation vérifie les types, **pas toutes les règles métier**. Un titre vide est un `String` valide pour Serde mais peut être interdit par ton application. Écris `fn valider(note: &Note) -> Result<(), String>` et teste cette règle.

```rust
#[derive(serde::Serialize, serde::Deserialize)]
struct Config { #[serde(default = "port_defaut")] port: u16 }
fn port_defaut() -> u16 { 3000 }
```
Un nouveau champ peut utiliser `#[serde(default)]` ou une fonction de valeur par défaut, mais n'ajoute pas des valeurs arbitraires qui masquent une configuration incorrecte. Les secrets n'ont pas leur place dans Git.

## 5. Sauvegarde plus sûre
Pour réduire les risques liés à une écriture interrompue, écris dans un fichier temporaire **dans le même répertoire**, ferme-le puis renomme-le. Selon l'OS et le système de fichiers, cette méthode ne garantit pas toute la durabilité après panne électrique ; pour une vraie garantie transactionnelle, utilise SQLite.

## 6. Fichiers synchrones ou asynchrones ?
`std::fs` bloque le thread courant. Dans un handler HTTP async, évite de l'utiliser pour des lectures longues : envisage `tokio::fs` ou `tokio::task::spawn_blocking`, selon le traitement. `tokio::fs` offre une API async, sans transformer le système de fichiers en moteur réellement non bloquant sur toutes les plateformes.

## 7. Erreurs fréquentes
- Confondre un chemin relatif (dépendant du dossier courant) avec un chemin absolu.
- Écraser un fichier sans sauvegarde préalable.
- Exécuter `unwrap()` sur du JSON fourni par un utilisateur.
- Désérialiser sans valider les invariants métier.
- Garder des secrets dans `config.json` versionné.

### Vérifie ta compréhension
Pourquoi une sauvegarde JSON n'est-elle pas une transaction multi-utilisateur ? Que faut-il vérifier avant de considérer une note valide ?

**Travaux :** [[16 - Index des TP]] · [[QCM Chapitre 16]] · [[Correspondances Chapitre 16]].

**Références :** [std::fs](https://doc.rust-lang.org/std/fs/) · [Serde](https://serde.rs/) · [serde_json](https://docs.rs/serde_json/).
