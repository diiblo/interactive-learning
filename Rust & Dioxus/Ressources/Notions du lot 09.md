# Notions du lot 09 — Fullstack, SQLite, sécurité

## À retenir
- **Client :** interface et interactions ; source non fiable pour l'identité et les droits.
- **Serveur :** validation des entrées, session, autorisations, services métier.
- **Dioxus 0.7 :** `#[server]` permet d'appeler des fonctions serveur ; Dioxus ne fournit pas une gestion d'authentification clé en main.
- **SQLx :** pool de connexions, requêtes paramétrées `.bind`, CRUD, transactions, migrations.
- **Sécurité :** hash Argon2id (sel aléatoire), cookie sécurisé, sessions à expiration, contrôles de propriété, protection CSRF/XSS selon l'architecture.

## Contrôle rapide
- [ ] Je peux expliquer le trajet d'une requête fullstack.
- [ ] Je peux créer une table avec des contraintes utiles.
- [ ] Je peux expliquer et tester une suppression limitée au propriétaire.
- [ ] Je différencie validation client et contrôle serveur.

## Sources
- [Dioxus Fullstack 0.7](https://dioxuslabs.com/learn/0.7/essentials/fullstack/)
- [Dioxus authentication 0.7](https://dioxuslabs.com/learn/0.7/essentials/fullstack/authentication/)
- [SQLx docs](https://docs.rs/sqlx/latest/sqlx/)

> Les sources PDF de programmation événementielle et de SQL ont orienté la progression pédagogique, pas les API Rust/Dioxus.
