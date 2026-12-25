# Chapitre 20 — RSX, composants et CSS

> [!abstract] Objectif
> Structurer une interface en composants réutilisables et la mettre en forme avec du CSS.

**Prérequis :** [[19 - Introduction a Dioxus et CLI]].

## 1. Comprendre RSX
`rsx!` décrit des éléments imbriqués : `div`, `header`, `h1`, `ul`, `li`, etc. On peut insérer des valeurs Rust entre accolades dans les chaînes de texte, et générer plusieurs éléments avec `for`.

```rust
use dioxus::prelude::*;

fn main() { dioxus::launch(App); }

#[component]
fn App() -> Element {
    let cours = ["Rust", "Dioxus", "SQL"];
    rsx! {
        section {
            h1 { "Ma bibliothèque" }
            ul {
                for nom in cours {
                    li { "{nom}" }
                }
            }
        }
    }
}
```

## 2. Extraction de composants
Pour éviter un composant `App` géant, créer des sous-composants. Un composant reçoit des **props** (paramètres) ; on peut ainsi afficher plusieurs cartes avec un même modèle.

```rust
#[component]
fn Carte(titre: String, description: String) -> Element {
    rsx! {
        article { class: "carte",
            h2 { "{titre}" }
            p { "{description}" }
        }
    }
}

#[component]
fn App() -> Element {
    rsx! {
        Carte { titre: "Rust", description: "Langage système" }
        Carte { titre: "Dioxus", description: "Interface déclarative" }
    }
}
```

Le composant décrit **comment rendre** une carte ; chaque appel fournit le **contenu**. Cela améliore la réutilisation et l'évolution des écrans.

## 3. Styliser avec un fichier CSS
Dioxus utilise CSS pour les interfaces web. Crée `assets/main.css` :

```css
body { font-family: system-ui, sans-serif; margin: 2rem; background: #f5f7fa; }
.carte { border: 1px solid #ccd3dd; border-radius: 12px; padding: 1rem; margin-bottom: 1rem; background: white; }
.carte h2 { margin-top: 0; }
```

Puis charge le fichier :

```rust
static MAIN_CSS: Asset = asset!("/assets/main.css");

#[component]
fn App() -> Element {
    rsx! {
        document::Stylesheet { href: MAIN_CSS }
        Carte { titre: "Rust", description: "Langage système" }
    }
}
```

**Important :** les snippets présentés dans les sections 2 et 3 sont des morceaux d'un même projet. Réunir imports, `main`, `static`, `Carte` et `App` dans un seul fichier ; il ne doit y avoir qu'une fonction `App`.

## 4. Sémantique et accessibilité
Utilise `header`, `main`, `nav`, `section` et `button` pour leurs rôles, pas seulement des `div`. Un contraste lisible, des titres hiérarchisés et un focus visible rendent l'interface plus utile.

## 5. Mise en page responsive
Utilise `display: grid`, `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))` pour une grille adaptable. Tester la largeur d'une fenêtre et l'affichage mobile.

## 6. Erreurs fréquentes
Confondre `class:` avec une variable Rust ; oublier de charger le CSS ; utiliser la même définition `App` deux fois ; créer des composants sans tenir compte de leur responsabilité.

## Exercices et validation
- [[20 - Index des TP]]
- [[QCM Chapitre 20]] · [[Correspondances Chapitre 20]]
- [Référence Dioxus RSX](https://dioxuslabs.com/learn/0.7/tutorial/rsx/)
- [Référence Dioxus CSS](https://dioxuslabs.com/learn/0.7/essentials/ui/styling/)
