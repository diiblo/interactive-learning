# Chapitre 25 — Architecture fullstack et Server Functions

> [!abstract] Objectif
> Expliquer le trajet d’une action entre navigateur, serveur et réponse typée, puis écrire une Server Function contrôlée.

**Prérequis :** [[24 - Asynchronisme, ressources et API]] (archive cumulative). **Environnement :** Rust stable + Dioxus **0.7** ; projet web/fullstack créé par `dx new`.

## Résultats attendus
- Expliquer la notion avec un schéma simple, sans réciter un bloc de code.
- Réaliser seul les six TP, puis comparer avec les corrigés séparés.
- Vérifier les erreurs, les données manquantes et les accès non autorisés.

## 1. Mise en situation
Tu construis un carnet de notes personnel. L'utilisateur clique dans une interface Dioxus, mais certaines actions modifient une base locale. Le serveur doit garder le contrôle des données et des autorisations : même si le client affiche un bouton, il n'est pas une source fiable.

## 2. Deux espaces d’exécution

Une interface Dioxus web est exécutée dans le navigateur ; les Server Functions sont exécutées sur le serveur. Le client doit pouvoir demander une opération sans embarquer la base de données ni un secret. Un utilisateur peut forger une requête sans passer par le formulaire : le serveur valide toujours.

```text
Navigateur --(requête)--> fonction serveur --(règle métier)--> stockage
Navigateur <--(résultat sérialisé ou erreur)-----------------------
```

**Question de raisonnement :** que faut-il tester pour éviter de confondre succès fonctionnel et sécurité ?

## 3. Installer le mode fullstack

Créer un projet avec `dx new` (choisir le modèle fullstack), vérifier les features générées plutôt que mélanger des exemples d’anciennes versions. En Dioxus 0.7, `fullstack` active les Server Functions, les commandes web et serveur peuvent nécessiter des cibles et réglages distincts.

```toml
# Extrait indicatif de Cargo.toml pour Dioxus 0.7
[dependencies]
dioxus = { version = "0.7", features = ["fullstack"] }
serde = { version = "1", features = ["derive"] }
# Utiliser les features web/server du squelette de dx new.
```

**Question de raisonnement :** que faut-il tester pour éviter de confondre succès fonctionnel et sécurité ?

## 4. Écrire une Server Function

La macro `#[server]` rend un appel côté client possible tout en conservant le corps sur le serveur. Le type de retour `Result<T, ServerFnError>` permet de représenter l’échec. Distinguer le transfert réseau du code métier.

```rust
use dioxus::prelude::*;
#[server]
async fn saluer(prenom: String) -> Result<String, ServerFnError> {
    let nom = prenom.trim();
    if nom.is_empty() {
        return Err(ServerFnError::new("Prénom requis"));
    }
    Ok(format!("Bonjour {nom}"))
}
// Depuis un événement async : saluer("Ada".into()).await
```

**Question de raisonnement :** que faut-il tester pour éviter de confondre succès fonctionnel et sécurité ?

## 5. Responsabilités des couches

Séparer interface, validation métier et accès aux données. Une Server Function orchestre : lire la session, valider la demande, appeler un service, traduire les erreurs. Elle ne doit pas contenir tout le programme.

```rust
fn normaliser_titre(s: &str) -> Result<String, &'static str> {
    let s = s.trim();
    if s.is_empty() { return Err("titre vide"); }
    if s.chars().count() > 120 { return Err("titre trop long"); }
    Ok(s.to_owned())
}
```

**Question de raisonnement :** que faut-il tester pour éviter de confondre succès fonctionnel et sécurité ?

## 6. Erreurs et tests

Retourner des messages adaptés à l’utilisateur ; journaliser les détails côté serveur sans divulguer chemin de fichier, SQL ou secret. Tester séparément la fonction métier avec `cargo test`, puis l’appel complet avec le serveur lancé.

```rust
#[test]
fn titre_valide() {
    assert_eq!(normaliser_titre("  Cours Rust  "), Ok("Cours Rust".into()));
    assert!(normaliser_titre("  ").is_err());
}
```

**Question de raisonnement :** que faut-il tester pour éviter de confondre succès fonctionnel et sécurité ?

## Méthode de vérification
1. Installer les dépendances réellement utilisées et inspecter le projet `dx new` avant de modifier les features.
2. Tester chaque fonction métier avec `cargo test` ; lancer `cargo check` et le serveur Dioxus pour les parties UI.
3. Vérifier une entrée valide, une entrée invalide et un accès interdit.
4. Noter ce qui est simulé et ce qui nécessite une vraie base ou une infrastructure de sessions.

## Erreurs fréquentes
- Croire qu'un contrôle visible dans l'interface protège une opération côté serveur.
- Utiliser `.unwrap()` sur une donnée incertaine ou une réponse réseau.
- Construire une requête SQL en concaténant des chaînes utilisateur.
- Copier un exemple serveur dans une cible navigateur sans séparer l'exécution.

## TP du chapitre
- [[TP 25-01 - Tracer une requete]]
- [[TP 25-02 - Valider un titre]]
- [[TP 25-03 - Premier service]]
- [[TP 25-04 - DTO de reponse]]
- [[TP 25-05 - Service et interface]]
- [[TP 25-06 - Mini contrat fullstack]]

## Auto-évaluation
- [[QCM Chapitre 25]]
- [[Correspondances Chapitre 25]]
- [[25 - Index des TP]]

## Références
- [Dioxus 0.7 — Fullstack](https://dioxuslabs.com/learn/0.7/essentials/fullstack/)
- [Dioxus 0.7 — Server Functions](https://dioxuslabs.com/learn/0.7/essentials/fullstack/server_functions/)
- [Dioxus 0.7 — Authentification](https://dioxuslabs.com/learn/0.7/essentials/fullstack/authentication/)
- [SQLx — Documentation](https://docs.rs/sqlx/latest/sqlx/)

> [!note] Sources de cours
> Les PDF fournis inspirent la progression événementielle, les exercices et le travail sur SQL ; leurs exemples Visual Basic/MySQL ne sont pas présentés comme du code Rust/Dioxus.
