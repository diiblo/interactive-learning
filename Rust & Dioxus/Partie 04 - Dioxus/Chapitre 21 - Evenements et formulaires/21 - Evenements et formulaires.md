# Chapitre 21 — Événements, formulaires et validation

> [!abstract] Objectif
> Recevoir une action utilisateur, exploiter les valeurs d'un formulaire et donner un retour visuel fiable.

**Prérequis :** [[20 - RSX, composants et CSS]]. Les Signals introduits ici sont approfondis au chapitre 22.

## 1. Le cycle d'un événement
L'utilisateur clique ou saisit du texte ; le système déclenche un **événement**, le gestionnaire Rust exécute une closure, puis l'interface reflète le nouvel état. Cette logique correspond au chapitre « contrôles et événements » de la source *Programmation événementielle*.

## 2. Premier bouton réactif
```rust
use dioxus::prelude::*;
fn main() { dioxus::launch(App); }
#[component]
fn App() -> Element {
    let mut compteur = use_signal(|| 0);
    rsx! {
        p { "Nombre de clics : {compteur}" }
        button { onclick: move |_| compteur += 1, "Ajouter" }
        button { onclick: move |_| compteur.set(0), "Réinitialiser" }
    }
}
```

`use_signal` conserve une valeur réactive. Le mot-clé `move` capture l'accès au signal dans la closure ; écrire dans le signal met à jour les vues qui en dépendent. Ne pas confondre le changement du signal et la reconstruction complète du programme.

## 3. Lire une saisie
```rust
#[component]
fn App() -> Element {
    let mut prenom = use_signal(String::new);
    rsx! {
        input {
            placeholder: "Votre prénom",
            value: "{prenom}",
            oninput: move |event| prenom.set(event.value()),
        }
        p { "Bonjour {prenom}" }
    }
}
```

`oninput` intervient au fil de la saisie ; `event.value()` récupère la valeur textuelle. Une valeur contrôlée rend l'état Rust source de vérité.

## 4. Soumettre un formulaire
```rust
#[component]
fn App() -> Element {
    let mut nom = use_signal(String::new);
    let mut message = use_signal(String::new);
    rsx! {
        form {
            onsubmit: move |evt| {
                evt.prevent_default();
                let valeur = nom.read().trim().to_owned();
                message.set(if valeur.is_empty() {
                    "Le nom est obligatoire.".to_owned()
                } else {
                    format!("Bienvenue {valeur}")
                });
            },
            label { r#for: "nom", "Nom" }
            input { id: "nom", value: "{nom}", oninput: move |e| nom.set(e.value()) }
            button { r#type: "submit", "Envoyer" }
        }
        p { "{message}" }
    }
}
```

Le `prevent_default()` empêche la navigation par défaut. Valider avant traitement, et afficher un retour accessible. **Attention :** une validation côté interface ne remplace jamais une validation côté serveur.

## 5. Formulaires fiables
- Afficher des messages spécifiques pour les erreurs attendues.
- Associer chaque `label` à son `input` via `for`/`id`.
- Distinguer saisie vide, saisie mal formée et saisie valide.
- Éviter les conversions `unwrap()` sur des textes entrés par l'utilisateur.
- Tester aussi l'envoi au clavier.

## 6. Événements à connaître
`onclick` pour cliquer ; `oninput` pour la saisie ; `onchange` pour un changement ; `onsubmit` pour le formulaire ; `onkeydown` pour une touche. Les événements peuvent se propager dans la hiérarchie : éviter les handlers parents et enfants contradictoires.

## Exercices et validation
- [[21 - Index des TP]]
- [[QCM Chapitre 21]] · [[Correspondances Chapitre 21]]
- [Dioxus — Handling User Input](https://dioxuslabs.com/learn/0.7/essentials/basics/event_handlers/)
