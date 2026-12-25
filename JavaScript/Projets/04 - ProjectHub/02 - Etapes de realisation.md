# ProjectHub — Étapes d’implémentation

1. **Modèle métier** — définir `User`, `Project`, `Task`, relations et droits d'accès.
2. **Schéma SQL** — créer tables, contraintes, migration initiale, données d’essai.
3. **Dépôt de données** — préparer les requêtes, gérer création, lecture et suppression.
4. **Sessions** — hash des mots de passe, session temporaire, cookie sécurisé selon l’environnement.
5. **API HTTP** — construire les routes, validations et codes d’erreur.
6. **Interface** — formulaire de connexion, liste projets, tâches et changements d’état.
7. **Sécurité et tests** — cas invalides, accès croisés, déconnexion, erreurs HTTP.
8. **Livraison** — variables d’environnement, Dockerfile, CI, guide de lancement et tests de restauration.

À chaque étape, teste le résultat et effectue un petit commit. Ne commence pas l'interface avant de vérifier l'API avec les tests.

**Point de départ :** `Depart/README.md` · [[Projets/04 - ProjectHub/04 - Recette|Recette]]
