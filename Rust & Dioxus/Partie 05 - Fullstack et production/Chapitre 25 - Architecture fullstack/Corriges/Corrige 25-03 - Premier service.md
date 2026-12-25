# Corrigé — TP 25-03 : Premier service

**Énoncé :** [[TP 25-03 - Premier service]] · **Cours :** [[25 - Architecture fullstack et Server Functions]]

> [!info] Solution de référence
> Ce corrigé propose une voie possible et précise lorsqu'il s'agit d'un extrait plutôt que d'une application complète.

## Proposition
```rust
use dioxus::prelude::*;
#[server]
async fn bonjour(nom:String)->Result<String,ServerFnError>{
 let nom=nom.trim();if nom.is_empty(){return Err(ServerFnError::new("nom requis"));}
 Ok(format!("Bonjour {nom}"))
}
// Dans le projet Dioxus 0.7 fullstack généré par `dx new`.
```

## Comprendre la solution
Le corps n’est exécuté que sur le serveur ; l’appel peut être déclenché depuis le composant.

## Test à réaliser
Une entrée non vide fonctionne ; une entrée vide produit une erreur.

Pour les extraits SQLx, préparer une base SQLite avec le schéma du chapitre, ajouter `sqlx` et les features `runtime-tokio`, `sqlite` et `macros` si nécessaire ; intégrer la fonction dans une application avec runtime Tokio. Les blocs SQL et les checklists ne sont pas des fichiers Rust compilables.

## Variante à essayer
Ajouter un scénario d'échec (valeur absente, erreur SQL ou droits manquants). Écrire un test, puis réexécuter la vérification.
