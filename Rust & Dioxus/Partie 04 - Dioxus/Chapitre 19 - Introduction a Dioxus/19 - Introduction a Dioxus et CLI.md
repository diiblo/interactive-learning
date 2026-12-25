# Chapitre 19 — Introduction à Dioxus et premier projet

> [!abstract] Objectif
> Comprendre le modèle déclaratif de Dioxus, installer les outils, créer et exécuter une interface Rust.

**Prérequis :** Rust jusqu'au chapitre 18 (Cargo, fonctions, closures). **Durée indicative :** 2 à 4 h avec les six TP.

## 1. Pourquoi Dioxus ?
Dioxus est un framework d'interface en **Rust** pour le web, le desktop et le mobile. Contrairement à un programme CLI, l'application réagit aux interactions et dessine son interface à partir d'une description déclarative. La programmation événementielle étudiée dans le PDF source distingue événements, composants et procédures de traitement : Dioxus applique ces principes avec des fonctions Rust et des événements tels que `onclick`.

La **première cible est web**, pour faciliter le débogage et réutiliser HTML/CSS ; le desktop sera étudié plus tard. Une application Dioxus est structurée autour de composants. Un composant renvoie un `Element`, souvent construit avec `rsx!`.

## 2. Installation
## Environnement de travail

Nous ciblons **Dioxus 0.7**. Installer Rust stable, puis la CLI Dioxus (`dx`) conformément à la [documentation officielle](https://dioxuslabs.com/learn/0.7/getting_started/). Dans un terminal :

```powershell
rustup update stable
cargo install dioxus-cli
dx doctor
```

Créer un projet via `dx new`, choisir **web** et le modèle de départ proposé par la CLI, puis entrer dans le dossier et lancer `dx serve`. Les questions affichées par `dx new` peuvent évoluer selon la version installée. Le projet créé contient un `Cargo.toml` et généralement un répertoire `src/` et `assets/`. Ne pas modifier aveuglément les dépendances générées.

> [!warning] Astuce
> Tester chaque exemple dans `src/main.rs` du projet **web** Dioxus généré. Les extraits qui montrent seulement `fn App()` supposent que le modèle fourni par `dx new` dispose déjà du point d'entrée `main`.

## 3. Une première interface
Dans `src/main.rs`, le point d'entrée le plus simple est :

```rust
use dioxus::prelude::*;

fn main() {
    dioxus::launch(App);
}

#[component]
fn App() -> Element {
    rsx! {
        main {
            h1 { "Bonjour Dioxus !" }
            p { "Mon premier écran Rust." }
        }
    }
}
```

**Lecture guidée :** `use dioxus::prelude::*` importe les éléments usuels ; `dioxus::launch(App)` lance l'interface ; `#[component]` définit un composant ; `rsx!` décrit la hiérarchie visuelle. Les accolades construisent une arborescence, elles ne sont pas des instructions HTML à envoyer au navigateur.

## 4. Déclaratif vs impératif
En programmation impérative, on décrit les actions (« créer un titre, l'insérer… »). En Dioxus, on décrit directement **le résultat à afficher**. Lorsque l'état changera, le framework mettra à jour la vue. Le détail de la réactivité sera approfondi au chapitre 22.

## 5. Lire et diagnostiquer les erreurs
- `dx doctor` : diagnostiquer l'environnement.
- `cargo check` : vérifier la compilation du code Rust.
- `dx serve` : compiler et servir l'application pendant le développement.
- Consoles du terminal et du navigateur : lire les messages au lieu de modifier des lignes au hasard.

## 6. Les bons réflexes
Nomme les composants en PascalCase, garde les fonctions courtes et distingue le contenu, la mise en page et les interactions. Committe un projet fonctionnel avant chaque TP.

## Expérience à réaliser
Avant d'écrire du code, **prédire** où apparaîtront les textes de l'exemple. Ajoute un deuxième paragraphe, puis vérifie visuellement. Explique la différence entre modifier le RSX et modifier une fonction Rust.

## Exercices et validation
- [[19 - Index des TP]]
- [[QCM Chapitre 19]] · [[Correspondances Chapitre 19]]
- [Dioxus — Getting Started](https://dioxuslabs.com/learn/0.7/getting_started/)
- [Dioxus — RSX](https://dioxuslabs.com/learn/0.7/tutorial/rsx/)
