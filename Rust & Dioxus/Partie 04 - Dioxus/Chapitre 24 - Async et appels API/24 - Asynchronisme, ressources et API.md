# Chapitre 24 — Asynchronisme, chargement et appels HTTP

> [!abstract] Objectifs
> Afficher des données distantes sans bloquer l’interface, gérer chargement, erreur et rafraîchissement.

**Prérequis :** [[23 - Router, navigation et layouts]] (présent dans l’archive cumulative). **Version :** Dioxus 0.7.

## À l’issue du chapitre, tu sauras
- Expliquer les mécanismes concernés avec tes propres mots.
- Reconnaître les erreurs de conception fréquentes.
- Écrire une solution et la vérifier sans consulter immédiatement le corrigé.

## Environnement
Réutilise le projet Dioxus web des chapitres 19 à 21. Si nécessaire, crée un projet avec `dx new`, puis `dx serve`. Lancer `cargo check` et `cargo test` pour tes fonctions métier. Les exemples de blocs sont des extraits à intégrer dans un `#[component] fn App() -> Element`, sauf indication contraire. Pour les routes et l’async, adapter `Cargo.toml` selon les indications.

## 1. Une tâche asynchrone

Une future avance aux points `.await`. Dioxus peut lancer un travail ponctuel via `spawn(async move {...})`, mais un bouton ne doit pas multiplier silencieusement les requêtes.

```rust
let mut message = use_signal(|| "Prêt".to_string());
rsx! { button { onclick: move |_| { spawn(async move {
    message.set("Terminé".into());
}); }, "Démarrer" } }
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## 2. Ressource asynchrone

`use_resource` dérive un résultat async et relance la future quand les signaux qu’elle lit changent. La lecture retourne `None` tant qu’aucune valeur n’est disponible ; ne pas confondre absence de résultat et erreur HTTP.

```rust
let base = use_signal(|| 5_i32);
let resultat = use_resource(move || async move { base() * 10 });
rsx! { if let Some(valeur) = resultat() { p { "{valeur}" } } else { p { "Chargement…" } } }
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## 3. HTTP + JSON

`reqwest` permet d’envoyer une requête et `serde::Deserialize` de lire du JSON. Dans le navigateur, choisir un endpoint qui autorise CORS ; traiter le code HTTP et l’échec de désérialisation.

```rust
#[derive(serde::Deserialize, Clone)]
struct Todo { id: u32, title: String, completed: bool }
async fn charger() -> Result<Vec<Todo>, String> {
    reqwest::get("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .await.map_err(|e| e.to_string())?
      .error_for_status().map_err(|e| e.to_string())?
      .json().await.map_err(|e| e.to_string())
}
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## 4. Quatre états d’interface

Distinguer **initial**, **chargement**, **succès**, **erreur** ; le succès avec tableau vide est un cinquième cas utile. Ne pas écrire `.unwrap()` sur une réponse réseau.

```rust
let ressource = use_resource(|| async { charger().await });
rsx! { match &*ressource.read() {
  None => rsx! { p { "Chargement…" } },
  Some(Err(e)) => rsx! { p { "Erreur : {e}" } },
  Some(Ok(d)) if d.is_empty() => rsx! { p { "Aucune donnée" } },
  Some(Ok(d)) => rsx! { p { "{d.len()} éléments" } },
} }
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## 5. Risques et tests

Éviter les appels à répétition, les secrets côté client et les recherches lancées à chaque touche sans contrôle. Tester avec une fausse réponse JSON avant de dépendre d’Internet.

```rust
#[derive(serde::Deserialize)]
struct Statut { valide: bool }
fn decoder(s: &str) -> Result<bool, serde_json::Error> {
    Ok(serde_json::from_str::<Statut>(s)?.valide)
}
#[test] fn json_local() { assert_eq!(decoder(r#"{"valide":true}"#).unwrap(), true); }
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## Erreurs classiques à éviter
- Confondre état applicatif, rendu et effet de bord.
- Utiliser `unwrap()` sur une donnée utilisateur ou réseau.
- Modifier plusieurs sources d’état qui représentent la même information.
- Écrire du code très long avant de tester une petite étape.

## Travaux pratiques
- [[TP 24-01 - Faux chargement]]
- [[TP 24-02 - Requete declenchee]]
- [[TP 24-03 - Rafraichissement]]
- [[TP 24-04 - Decodage JSON]]
- [[TP 24-05 - API distante]]
- [[TP 24-06 - Mini navigateur de donnees]]

## Consolidation
- [[24 - Index des TP]]
- [[QCM Chapitre 24]]
- [[Correspondances Chapitre 24]]

**Documentation :** [Dioxus 0.7](https://dioxuslabs.com/learn/0.7/) ; les sources PDF fournies servent de référence pédagogique pour la progression par exercices et les notions de programmation événementielle (elles ne documentent pas les API Dioxus).
