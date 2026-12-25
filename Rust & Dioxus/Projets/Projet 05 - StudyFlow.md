# Projet 05 — StudyFlow : application d'études

> [!abstract] Projet final — Défi autonome
> Construire une application Rust/Dioxus fullstack professionnelle, sans recopier la solution de référence. Relie les 30 chapitres de la formation.

## Objectif
Centraliser les cours, les tâches, les séances de révision et la progression de l'apprenant dans une application web. Préparer également une version desktop, avec choix explicite de ce qui reste serveur.

## Public et périmètre
Un apprenant inscrit gère **ses propres données**. Le MVP comporte : authentification, tableau de bord, cours, tâches, révisions et statistique de progression. Aucun paiement, IA générative ou application mobile n'est demandé.

## Règles métier
1. Un utilisateur ne lit ou ne modifie que ses cours, tâches et séances.
2. Un cours possède un titre non vide ; une tâche a un statut `à faire` / `en cours` / `terminée`.
3. Une tâche peut être liée à un cours et posséder une échéance facultative.
4. Une séance de révision appartient à un cours et possède date/durée positive.
5. La progression est définie clairement : tâches terminées / tâches totales, zéro si total = 0 ; afficher le mode de calcul.
6. Aucune donnée n'est perdue après rechargement, reconnexion ou redémarrage du serveur.

## Architecture minimale
- Interface Dioxus 0.7, composants, RSX, Router, Signals.
- Cas d'utilisation en Rust, indépendants des composants.
- Server Functions et contrôle des droits **côté serveur**.
- SQLite avec schéma et migrations SQLx ; transactions pour écritures liées.
- Sessions gérées côté serveur avec cookie adapté, mots de passe hachés par Argon2id et sel unique (bibliothèque maintenue).
- Logs sans secrets, variables d'environnement et gestion explicite des erreurs.

## Modèle de données (suggestion)
```text
users(id, email UNIQUE, password_hash, created_at)
courses(id, owner_id, title, description, created_at)
tasks(id, owner_id, course_id NULL, title, status, due_at NULL)
revisions(id, owner_id, course_id, occurred_at, duration_minutes)
sessions(id_hash, user_id, expires_at)
```
Toutes les relations d'appartenance, suppressions et index sont à définir. Le client ne choisit jamais librement `owner_id` pour autoriser ses propres requêtes.

## Parcours à réaliser
- Inscription → connexion → création d'un cours → ajout de trois tâches → marquer une tâche terminée → consulter le pourcentage → planifier une révision → se déconnecter → vérifier le refus de modification sans session.
- Tester un accès direct à l'ID d'une tâche appartenant à un autre utilisateur : **403/404** selon la politique définie, jamais une modification autorisée.

## Livrables
1. Dépôt Git avec README d'installation et jeu de données de démonstration sans secrets.
2. Migrations, schéma, contrats des Server Functions et diagramme simple.
3. Tests `cargo test`, tests d'intégration SQL, au moins un parcours navigateur automatisé.
4. Configuration de qualité CI, procédure de lancement web/desktop et build reproductible.
5. Documentation de déploiement, sauvegarde, restauration et rollback.

## Jalons
- J1 Domaine et migrations
- J2 Authentification et contrôle d'accès
- J3 CRUD cours et tâches
- J4 Révisions et statistiques
- J5 Tests, recette et corrections
- J6 Packaging et documentation finale

## Critères d'acceptation
- [ ] Deux utilisateurs ne peuvent pas accéder aux données de l'autre.
- [ ] CRUD fonctionnels après rechargement avec validations d'entrée.
- [ ] Progression juste pour zéro tâche, tâches partielles et tâches terminées.
- [ ] Au moins un test négatif pour chaque Server Function sensible.
- [ ] Aucun mot de passe en clair, aucun secret commité, HTTPS prévu en production.
- [ ] `cargo fmt --check`, `cargo clippy` et `cargo test` exécutés et documentés.
- [ ] Parcours E2E reproductible sur environnement isolé.
- [ ] Build web vérifié, cible desktop et limites documentées.
- [ ] Sauvegarde / restauration testées sur copie de la base.

## Barème / 100
| Dimension | Points |
|---|---:|
| Fonctionnalités et règles métier | 25 |
| Sécurité et séparation client/serveur | 20 |
| Architecture et qualité Rust | 15 |
| Tests et comportement en erreur | 15 |
| UX et accessibilité | 10 |
| Déploiement, documentation et reproductibilité | 15 |

> [!warning] Évaluation honnête
> Ne pas attribuer les points « tests » ou « livraison » sans avoir exécuté les scénarios et vu les résultats.

**Après ta tentative :** [[Projet 05 - Pistes et solution de reference]].
