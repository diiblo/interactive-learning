# Chapitre 01 — Introduction à Rust, Rustup et Cargo

> [!abstract] Objectif
> Installer l'outillage Rust, comprendre la compilation et créer un projet Cargo autonome. Aucun prérequis sur Rust.

## 1. Pourquoi apprendre Rust ?
Rust est un langage compilé, à typage statique. Il vise la fiabilité et les performances. Son compilateur vérifie notamment des règles de propriété et d'emprunt qui seront expliquées au chapitre 07. Au début, il suffit de retenir trois idées : **le code est vérifié avant son exécution**, **le compilateur signale des incohérences**, **Cargo organise le projet**.

**Langage vs outil** : `rustc` compile le code ; `cargo` crée, construit, teste et exécute les projets ; `rustup` installe et met à jour les toolchains. Les différences entre ces outils sont importantes.

## 2. Installer l'environnement

### Windows
1. Télécharger Rust depuis https://rustup.rs/ et lancer `rustup-init.exe`.
2. Installer les outils de compilation Windows demandés par l'installateur, si nécessaire.
3. Ouvrir un **nouveau** terminal PowerShell et exécuter :

```powershell
rustc --version
cargo --version
rustup --version
```

### Linux/macOS
Consulter les instructions officielles sur https://rustup.rs/ et exécuter les mêmes commandes de vérification dans un terminal.

Si `cargo` est introuvable : rouvrir le terminal, vérifier l'installation et le `PATH`. Ne pas réinstaller à l'aveugle.

## 3. Premier programme : lire, prédire, exécuter

```rust
fn main() {
    println!("Bonjour, Rust !");
}
```

- `fn` annonce une fonction ; `main` est le point d'entrée d'un exécutable.
- `{ ... }` délimite un bloc de code.
- `println!` affiche une ligne. Le `!` indique ici une **macro**.
- `"..."` représente un texte, `;` termine une instruction.

### Compiler un fichier seul
Enregistrons ce programme dans `main.rs`, puis :

```bash
rustc main.rs
```

L'exécutable créé se lance différemment selon le système (`./main` sur Linux/macOS, `./main.exe` sur Windows). Cette méthode sert à comprendre ce que fait un compilateur. **Pour les projets, préférer Cargo.**

## 4. Premier projet Cargo

```bash
cargo new bonjour_rust
cd bonjour_rust
cargo run
```

Le dossier obtenu contient :

```text
bonjour_rust/
├── Cargo.toml
└── src/
    └── main.rs
```

`Cargo.toml` décrit le package ; `src/main.rs` contient le programme. Le fichier `Cargo.lock` et le dossier `target/` peuvent apparaître après la construction. Le premier permet de conserver les versions résolues de dépendances ; le second contient les artefacts de compilation.

## 5. Les commandes essentielles

| Commande | Rôle | Quand l'utiliser |
|---|---|---|
| `cargo run` | Compiler puis exécuter | Vérifier un comportement |
| `cargo check` | Vérifier le programme plus rapidement | Pendant le développement |
| `cargo build` | Construire l'application | Produire un binaire de développement |
| `cargo build --release` | Construire en mode optimisé | Mesurer ou distribuer |
| `cargo test` | Exécuter les tests | Détecter une régression |
| `cargo fmt` | Formater le code | Garder un style cohérent |
| `cargo clippy` | Analyser et suggérer des améliorations | Éviter des erreurs fréquentes |

## 6. Les erreurs sont des indices

Essayez volontairement :

```rust
fn main() {
    println!("Bonjour"
}
```

Le compilateur signalera un délimiteur manquant. Corrigez **une erreur à la fois**, relancez `cargo check`, puis `cargo run`. Un bon développeur ne mémorise pas tous les messages : il apprend à les lire.

## 7. Mini-atelier guidé

1. Créez `carte_visite` avec Cargo.
2. Faites afficher trois lignes : votre prénom, le langage étudié, un objectif.
3. Exécutez `cargo fmt`, `cargo check` et `cargo run`.
4. Changez une phrase, et vérifiez le nouveau résultat.

**Questions de compréhension :** Pourquoi utiliser Cargo plutôt que `rustc` seul ? Quelle différence entre `cargo check` et `cargo run` ? Pourquoi le nom de fonction `main` est-il particulier ?

## À retenir
- Rust n'est pas Cargo : Cargo est l'outil de gestion de projets.
- Un programme exécutable Rust commence généralement dans `fn main()`.
- Une macro d'affichage peut être appelée avec `println!`.
- Chaque erreur de compilation peut aider à comprendre une règle.

**Suite :** [[02 - Variables, types et operateurs]]. **Exercices :** [[01 - Index des TP]].
