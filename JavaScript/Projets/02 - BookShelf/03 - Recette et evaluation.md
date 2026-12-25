# Recette et évaluation — BookShelf

**Barème sur 100 points**

| Critère | Points | Vérification |
|---|---:|---|
| Lire et afficher proprement les livres | 15 | Liste, état vide, chargement, erreur |
| Recherche et tri | 10 | Recherche insensible à la casse, pas de mutation |
| Création POST | 15 | Validation, réponse 201, affichage actualisé |
| Remplacement PUT et statut PATCH | 15 | Modifications correctes ; conservation des champs |
| Suppression DELETE | 10 | Confirmation, 204, absence d'erreur JSON |
| Architecture modulaire | 15 | api.js / ui.js / state.js / main.js |
| Tests automatisés | 10 | Au moins 3 tests utiles et réussis |
| Accessibilité et sécurité minimale | 10 | Focus, annonces, textContent, pas de secret |

## Recette manuelle

- [ ] Démarrer l'API et le client ; les livres initiaux s'affichent.
- [ ] Arrêter l'API ; actualiser puis voir une erreur et un bouton réutilisable.
- [ ] Créer un livre valide ; son identifiant provient du serveur.
- [ ] Essayer un titre vide : le formulaire refuse et l'API refuserait aussi un appel direct.
- [ ] Modifier puis terminer un livre ; les autres champs restent inchangés.
- [ ] Supprimer un livre avec confirmation, puis constater qu'il a disparu.
- [ ] Taper dans le filtre, changer le tri, vérifier que les données ne changent pas.
- [ ] Utiliser l'application au clavier et vérifier le `role="status"`.
- [ ] Exécuter `npm test` puis `npm run build`.

**Limite volontaire :** aucune authentification ni vraie base de données ; ne pas déployer cette API publiquement.
