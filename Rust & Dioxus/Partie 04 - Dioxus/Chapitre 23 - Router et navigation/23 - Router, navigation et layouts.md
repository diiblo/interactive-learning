# Chapitre 23 — Router, navigation typée et pages

> [!abstract] Objectifs
> Créer un parcours utilisateur multi-pages avec URLs partageables, paramètres et navigation contrôlée.

**Prérequis :** [[22 - Signals, hooks et etat partage]] (présent dans l’archive cumulative). **Version :** Dioxus 0.7.

## À l’issue du chapitre, tu sauras
- Expliquer les mécanismes concernés avec tes propres mots.
- Reconnaître les erreurs de conception fréquentes.
- Écrire une solution et la vérifier sans consulter immédiatement le corrigé.

## Environnement
Réutilise le projet Dioxus web des chapitres 19 à 21. Si nécessaire, crée un projet avec `dx new`, puis `dx serve`. Lancer `cargo check` et `cargo test` pour tes fonctions métier. Les exemples de blocs sont des extraits à intégrer dans un `#[component] fn App() -> Element`, sauf indication contraire. Pour les routes et l’async, adapter `Cargo.toml` selon les indications.

## 1. URL et composant

Le routeur associe une URL à un composant. Activer la feature `router` du paquet Dioxus et définir un enum `Routable` ; un `Link` génère une navigation interne sans URL codée en dur.

```rust
#[derive(Clone, Debug, PartialEq, Routable)]
enum Route {
  #[route("/")] Accueil,
  #[route("/apropos")] Apropos,
}
fn main() { dioxus::launch(|| rsx! { Router::<Route> {} }); }
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## 2. Routes et liens

Le nom d’une variante correspond par défaut au composant rendu. Chaque `#[route]` exige un chemin distinct. `Link { to: Route::Apropos, "À propos" }` est typé.

```rust
#[component]
fn Accueil() -> Element { rsx! { h1 { "Accueil" } Link { to: Route::Apropos, "En savoir plus" } } }
#[component]
fn Apropos() -> Element { rsx! { h1 { "À propos" } } }
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## 3. Paramètres de chemin

Une route dynamique comme `/notes/:id` lit l’identifiant dans une variante possédant un champ `id`. Utiliser l’ID pour rechercher la donnée ; afficher un état absent si l’élément n’existe pas.

```rust
#[derive(Clone, Debug, PartialEq, Routable)]
enum Route {
 #[route("/")] Accueil,
 #[route("/notes/:id")] Note { id: u32 },
}
#[component]
fn Note(id: u32) -> Element { rsx! { h2 { "Note {id}" } } }
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## 4. Layouts et routes imbriquées

Un layout réutilise le menu et un `Outlet` pour afficher la page fille. Réduire la duplication des barres de navigation ; ne pas confondre layout et simple composant décoratif.

```rust
// Organisation illustrative :
// Layout (navigation + Outlet<Route>)
// ├── Accueil
// └── Notes {id}
// Contrôler les syntaxes de routes imbriquées dans la doc 0.7.
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## 5. Navigation et qualité

Tester la navigation depuis l’accueil, le rechargement direct d’une URL, les IDs invalides, les retours arrière et les erreurs 404. Un lien vers une page inexistante doit être traité.

```rust
fn titre_note(id: u32) -> Option<&'static str> {
    match id { 1 => Some("Ownership"), 2 => Some("Signals"), _ => None }
}
#[test] fn note_absente() { assert_eq!(titre_note(99), None); }
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## Erreurs classiques à éviter
- Confondre état applicatif, rendu et effet de bord.
- Utiliser `unwrap()` sur une donnée utilisateur ou réseau.
- Modifier plusieurs sources d’état qui représentent la même information.
- Écrire du code très long avant de tester une petite étape.

## Travaux pratiques
- [[TP 23-01 - Deux pages]]
- [[TP 23-02 - Menu a trois liens]]
- [[TP 23-03 - Details numeriques]]
- [[TP 23-04 - Titre selon ID]]
- [[TP 23-05 - Barre de navigation]]
- [[TP 23-06 - Carnet multipage]]

## Consolidation
- [[23 - Index des TP]]
- [[QCM Chapitre 23]]
- [[Correspondances Chapitre 23]]

**Documentation :** [Dioxus 0.7](https://dioxuslabs.com/learn/0.7/) ; les sources PDF fournies servent de référence pédagogique pour la progression par exercices et les notions de programmation événementielle (elles ne documentent pas les API Dioxus).
