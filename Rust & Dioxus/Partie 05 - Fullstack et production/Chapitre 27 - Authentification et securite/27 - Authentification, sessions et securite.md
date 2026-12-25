# Chapitre 27 — Authentification, sessions et sécurité

> [!abstract] Objectif
> Différencier identité, authentification et autorisation, comprendre une session sécurisée et contrôler chaque opération sensible.

**Prérequis :** [[26 - SQLite, SQLx et CRUD fullstack]] (archive cumulative). **Environnement :** Rust stable + Dioxus **0.7** ; projet web/fullstack créé par `dx new`.

## Résultats attendus
- Expliquer la notion avec un schéma simple, sans réciter un bloc de code.
- Réaliser seul les six TP, puis comparer avec les corrigés séparés.
- Vérifier les erreurs, les données manquantes et les accès non autorisés.

## 1. Mise en situation
Tu construis un carnet de notes personnel. L'utilisateur clique dans une interface Dioxus, mais certaines actions modifient une base locale. Le serveur doit garder le contrôle des données et des autorisations : même si le client affiche un bouton, il n'est pas une source fiable.

## 2. Identité, authentification, autorisation

L’authentification prouve qui appelle ; l’autorisation détermine ce qui est permis. Une page cachée dans l’interface ne constitue pas une protection : toute Server Function doit vérifier les droits.

```rust
#[derive(Debug, Clone, Copy)] struct Session { user_id: i64 }
#[derive(Debug, Clone, Copy)] struct Note { id:i64, owner_id:i64 }
fn peut_modifier(session:Session, note:Note)->bool {
    session.user_id == note.owner_id
}
```

**Question de raisonnement :** que faut-il tester pour éviter de confondre succès fonctionnel et sécurité ?

## 3. Mot de passe : stockage

Ne stocker aucun mot de passe en clair, ni via SHA-256 seul. Utiliser une bibliothèque maintenue implémentant Argon2id avec un sel unique aléatoire et des paramètres adaptés. Ne jamais écrire le mot de passe dans un journal.

```text
INSCRIPTION : mot de passe -> Argon2id + sel aléatoire -> hash en base
CONNEXION   : mot de passe fourni -> vérification de hash -> session
JAMAIS : plaintext, MD5, SHA-256 non salé, mot de passe dans URL
```

**Question de raisonnement :** que faut-il tester pour éviter de confondre succès fonctionnel et sécurité ?

## 4. Session et cookies

Préférer une session serveur avec identifiant opaque et expiration. Sur le web, le cookie de session doit être `HttpOnly`, `Secure` en HTTPS et posséder un `SameSite` adapté. Régénérer la session après connexion, l’invalider à la déconnexion ; ne pas accepter d’ID utilisateur fourni par le client comme preuve d’identité.

```text
Set-Cookie: sid=<jeton_opaque>; HttpOnly; Secure; SameSite=Lax; Path=/
# Exemple de forme : la vraie réponse doit être émise par le serveur HTTPS.
# Le contenu du cookie n'est pas un identifiant utilisateur librement choisi.
```

**Question de raisonnement :** que faut-il tester pour éviter de confondre succès fonctionnel et sécurité ?

## 5. CSRF, XSS et entrées

Une protection CSRF reste à étudier pour les actions basées sur des cookies, selon le modèle SameSite et les origines autorisées. Valider longueur, format et droit côté serveur. Échapper les contenus affichés et éviter de rendre du HTML arbitraire. Utiliser des requêtes SQL paramétrées.

```rust
fn valider_titre(s: &str) -> Result<&str, &'static str> {
    let s=s.trim();
    if s.len() > 256 || s.is_empty() { return Err("titre invalide"); }
    Ok(s)
}
```

**Question de raisonnement :** que faut-il tester pour éviter de confondre succès fonctionnel et sécurité ?

## 6. Menaces et tests de contrôle

Exécuter les tests : accès sans session, session expirée, utilisateur A demandant la note B, modification et suppression non autorisées. Limiter les essais de connexion, utiliser TLS et ne jamais montrer des détails internes aux clients. Dioxus 0.7 ne fournit pas de système d’authentification prêt à l’emploi.

```rust
#[test]
fn controle_proprietaire() {
    let alice=Session{user_id:1};
    let note=Note{id:20,owner_id:2};
    assert!(!peut_modifier(alice,note));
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
- [[TP 27-01 - Qui peut modifier]]
- [[TP 27-02 - Ne pas exposer les secrets]]
- [[TP 27-03 - Verifier une session]]
- [[TP 27-04 - Controle sur ressource]]
- [[TP 27-05 - Audit de connexion]]
- [[TP 27-06 - Scenario attaque]]

## Auto-évaluation
- [[QCM Chapitre 27]]
- [[Correspondances Chapitre 27]]
- [[27 - Index des TP]]

## Références
- [Dioxus 0.7 — Fullstack](https://dioxuslabs.com/learn/0.7/essentials/fullstack/)
- [Dioxus 0.7 — Server Functions](https://dioxuslabs.com/learn/0.7/essentials/fullstack/server_functions/)
- [Dioxus 0.7 — Authentification](https://dioxuslabs.com/learn/0.7/essentials/fullstack/authentication/)
- [SQLx — Documentation](https://docs.rs/sqlx/latest/sqlx/)

> [!note] Sources de cours
> Les PDF fournis inspirent la progression événementielle, les exercices et le travail sur SQL ; leurs exemples Visual Basic/MySQL ne sont pas présentés comme du code Rust/Dioxus.
