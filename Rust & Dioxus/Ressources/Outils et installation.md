# Outils et installation

1. Installer Rust avec https://rustup.rs/ puis vérifier `rustc --version` et `cargo --version`.
2. Créer un projet : `cargo new apprentissage_rust` puis `cd apprentissage_rust`.
3. Écrire dans `src/main.rs`, vérifier `cargo check`, exécuter `cargo run`.
4. Pour tester : `cargo test` ; pour formater : `cargo fmt` ; pour les avertissements : `cargo clippy` (si le composant est installé).
5. Installer VS Code + rust-analyzer (facultatif) et ouvrir le dossier Cargo.

**Organisation conseillée :** un projet Cargo par TP, pour éviter les collisions entre fonctions `main`.
