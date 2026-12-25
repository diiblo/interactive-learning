# Chapitre 22 — Signals, hooks et état réactif

> [!abstract] Objectifs
> Construire une interface dont les vues suivent les changements de données, sans variables globales fragiles.

**Prérequis :** [[21 - Evenements et formulaires]] (présent dans l’archive cumulative). **Version :** Dioxus 0.7.

## À l’issue du chapitre, tu sauras
- Expliquer les mécanismes concernés avec tes propres mots.
- Reconnaître les erreurs de conception fréquentes.
- Écrire une solution et la vérifier sans consulter immédiatement le corrigé.

## Environnement
Réutilise le projet Dioxus web des chapitres 19 à 21. Si nécessaire, crée un projet avec `dx new`, puis `dx serve`. Lancer `cargo check` et `cargo test` pour tes fonctions métier. Les exemples de blocs sont des extraits à intégrer dans un `#[component] fn App() -> Element`, sauf indication contraire. Pour les routes et l’async, adapter `Cargo.toml` selon les indications.

## 1. Pourquoi un Signal ?

Une variable locale classique est recréée lors du rendu. Un `Signal<T>` appartient au cycle de vie du composant ; `use_signal` initialise sa valeur et les lectures établissent les dépendances réactives.

```rust
let mut compteur = use_signal(|| 0);
rsx! { button { onclick: move |_| compteur += 1, "{compteur}" } }
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## 2. Lire et modifier

`signal()` lit une valeur clonable, `signal.read()` emprunte la valeur, `signal.set(...)` la remplace, `signal.write()` fournit un accès mutable ; il faut éviter de garder des emprunts ouverts pendant une écriture.

```rust
let mut mots = use_signal(|| vec!["Rust".to_string()]);
rsx! { button { onclick: move |_| mots.write().push("Dioxus".into()), "Ajouter" }
  p { "Nombre : {mots.read().len()}" } }
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## 3. Dériver sans dupliquer

`use_memo` calcule une valeur dérivée et suit les signaux lus ; ne stocke pas une copie supplémentaire que tu devrais synchroniser à la main.

```rust
let nombre = use_signal(|| 3_i32);
let double = use_memo(move || nombre() * 2);
rsx! { p { "Double : {double}" } }
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## 4. Effets et état partagé

`use_effect` exécute un effet réactif ; réserver les effets aux interactions externes et pas aux calculs. Pour partager un état entre descendants, utiliser le contexte (`use_context_provider` / `use_context`) ou remonter le Signal au parent.

```rust
#[derive(Clone, Copy)]
struct Theme(Signal<bool>);
// Dans le composant parent :
let sombre = use_signal(|| false);
use_context_provider(|| Theme(sombre));
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## 5. Flux de données et tests

Garder des fonctions pures pour filtrer, compter, valider. Elles se testent avec `cargo test` indépendamment du moteur d’interface ; vérifier qu’une mise à jour ne modifie pas les autres champs.

```rust
fn compter_termines(taches: &[bool]) -> usize {
    taches.iter().filter(|&&fini| fini).count()
}
#[test] fn test_compte(){assert_eq!(compter_termines(&[true,false,true]),2);}
```

**À expliquer à voix haute :** que se passe-t-il avant et après l’action, et quelle valeur doit être affichée ?

## Erreurs classiques à éviter
- Confondre état applicatif, rendu et effet de bord.
- Utiliser `unwrap()` sur une donnée utilisateur ou réseau.
- Modifier plusieurs sources d’état qui représentent la même information.
- Écrire du code très long avant de tester une petite étape.

## Travaux pratiques
- [[TP 22-01 - Compteur signe]]
- [[TP 22-02 - Score et reset]]
- [[TP 22-03 - Double derive]]
- [[TP 22-04 - Liste reactive]]
- [[TP 22-05 - Filtrage de taches]]
- [[TP 22-06 - Mini tableau de bord]]

## Consolidation
- [[22 - Index des TP]]
- [[QCM Chapitre 22]]
- [[Correspondances Chapitre 22]]

**Documentation :** [Dioxus 0.7](https://dioxuslabs.com/learn/0.7/) ; les sources PDF fournies servent de référence pédagogique pour la progression par exercices et les notions de programmation événementielle (elles ne documentent pas les API Dioxus).
