# Projet 04 — Pistes et solution de référence

**Sujet :** [[Projet 04 - Carnet de notes Dioxus]]

> [!warning] Correction à consulter après une tentative autonome.

## Architecture proposée
- `src/main.rs` : composants et déclaration des routes.
- `Note { id: u32, titre: String, corps: String }` : modèle.
- `Signal<Vec<Note>>` dans un contexte partagé pour conserver le contenu entre pages.
- `fn rechercher(notes: &[Note], mot: &str) -> Vec<&Note>` : filtre pur.
- `fn valider_titre(titre: &str) -> Result<(), &'static str>` : règle métier.

## Extrait de logique métier testable

```rust
#[derive(Clone, Debug, PartialEq)]
struct Note { id: u32, titre: String, corps: String }

fn valider_titre(titre: &str) -> Result<(), &'static str> {
    if titre.trim().is_empty() { Err("Titre obligatoire") } else { Ok(()) }
}
fn rechercher<'a>(notes: &'a [Note], mot: &str) -> Vec<&'a Note> {
    let mot = mot.to_lowercase();
    notes.iter().filter(|n| n.titre.to_lowercase().contains(&mot)).collect()
}
#[test]
fn recherche_et_validation() {
    let notes = vec![Note { id: 1, titre: "Rust Ownership".into(), corps: "...".into() }];
    assert_eq!(rechercher(&notes, "RUST").len(), 1);
    assert!(valider_titre("  ").is_err());
}
```

## Extrait de shell Dioxus 0.7

```rust
use dioxus::prelude::*;
#[derive(Clone,Debug,PartialEq,Routable)]
enum Route {
    #[route("/")] Accueil,
    #[route("/notes/:id")] Detail { id: u32 },
}
#[derive(Clone,Copy)]
struct Notes(Signal<Vec<String>>);
fn main() { dioxus::launch(App); }
#[component]
fn App() -> Element {
    let notes = use_signal(|| vec!["Ownership".to_string(), "Signals".to_string()]);
    use_context_provider(|| Notes(notes));
    rsx! { Router::<Route> {} }
}
#[component]
fn Accueil() -> Element {
    let notes = use_context::<Notes>().0;
    rsx! { h1 { "Mes notes : {notes.read().len()}" }
        for (i,t) in notes.read().iter().enumerate() {
            Link { key: "{i}", to: Route::Detail { id: i as u32 }, "{t}" }
        }
    }
}
#[component]
fn Detail(id: u32) -> Element {
    let notes = use_context::<Notes>().0;
    let titre = notes.read().get(id as usize).cloned();
    rsx! { match titre {
        Some(t) => rsx! { h2 { "{t}" } },
        None => rsx! { p { "Note introuvable" } },
    } }
}
```

**Limite assumée de cet extrait :** l’ID est ici l’index de la liste ; pour gérer la suppression, passer impérativement à des identifiants stables attribués à l’ajout, indépendants de la position. L’extrait montre le contexte et la navigation, **pas** la totalité du projet. Il reste à développer les formulaires, le CRUD, le filtre et leurs tests : ces tâches sont volontairement laissées à l’apprenant.

## Points de contrôle
1. Tester un ID invalide et un titre vide.
2. Vérifier que le contexte conserve la liste entre deux routes.
3. Éviter de maintenir une seconde liste filtrée modifiable : la dériver.
4. Pour la persistance et le serveur, continuer avec les chapitres 25 et 26.
