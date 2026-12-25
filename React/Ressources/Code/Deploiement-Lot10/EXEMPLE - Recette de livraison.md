# Modèle de recette

| Scénario | Résultat attendu | Résultat exécuté (OK/KO/non exécuté) | Preuve |
|---|---|---|---|
| Accueil | page 200 et titre visible | non exécuté | |
| Route profonde | navigation et F5 sans 404 nginx | non exécuté | |
| Utilisateur non connecté | API privée refuse l'accès | non exécuté | |
| Projet d'un autre compte | 403 côté serveur | non exécuté | |
| Session expirée | état UI adapté | non exécuté | |

**Version prévue :** `v1.0.0` (à remplacer par une vraie version).

**Rollback :** repasser à l'image immuable de la version précédemment validée. Les migrations de base nécessitent un plan séparé.
