# Évaluation — Lot 09 (chapitres 25 à 27)

**Objectif :** maîtriser le parcours UI → Server Function → service → SQLite et contrôler les droits.

## Partie A — Questions (20 points)
1. Qu'est-ce qu'une Server Function et dans quel environnement est-elle exécutée ? (4)
2. Différence entre authentification et autorisation ? (4)
3. Pourquoi une requête SQL doit-elle utiliser `.bind` ? (4)
4. Pourquoi un utilisateur connecté ne peut-il pas simplement envoyer `owner_id=12` pour accéder à un autre compte ? (4)
5. Que garantissent les transactions SQL ? (4)

## Partie B — Cas pratique (50 points)
À partir du schéma `notes` du chapitre 26, construire une opération serveur qui enregistre une note pour l'utilisateur authentifié ; vérifier le titre, sauvegarder et renvoyer l'identifiant. Puis créer la lecture et la suppression en filtrant par `owner_id` dérivé de la session.
- Validation du titre : 10
- Requête paramétrée : 10
- Filtre propriétaire : 15
- Traitement d'erreur : 10
- Explication du rôle des couches : 5

## Partie C — Audit sécurité (30 points)
Tester (ou décrire précisément des tests automatisables) :
- requête anonyme : 10
- tentative de suppression d'une note d'un autre utilisateur : 10
- session expirée : 5
- entrée avec apostrophe et longueur excessive : 5

## Corrigé indicatif (à ne lire qu'après)
> [!answer]- Éléments de réponse
> A : fonction exécutée côté serveur avec appel typé depuis le client ; authentification = identité, autorisation = droits ; `bind` paramètre les données ; owner_id doit venir de la session vérifiée ; transaction = tout-ou-rien. B : `title.trim()`, validation longueur, `INSERT` avec `.bind`, `SELECT/DELETE WHERE id=? AND owner_id=?`, `Result` sans `unwrap` sur le réseau. C : chaque cas doit être refusé par la couche serveur lorsque nécessaire.

**Cours :** [[25 - Architecture fullstack et Server Functions]] · [[26 - SQLite, SQLx et CRUD fullstack]] · [[27 - Authentification, sessions et securite]]
