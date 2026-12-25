# ProjectHub — Recette de validation

- [ ] Le serveur démarre avec une version récente de Node LTS.
- [ ] `/health` répond 200 ; `/ready` répond 200 si SQLite répond.
- [ ] La connexion avec un mot de passe incorrect répond 401.
- [ ] Une session correcte peut afficher ses projets.
- [ ] Un projet créé est visible par son propriétaire.
- [ ] Un autre utilisateur ne voit pas ce projet, et reçoit 403 pour ses tâches.
- [ ] Un nom vide est refusé avec 422.
- [ ] Une tentative avec Origin incorrect est refusée.
- [ ] Une tâche peut passer de todo à doing puis done.
- [ ] La déconnexion invalide le cookie de session.
- [ ] Le fichier SQLite conserve les données métier après un redémarrage.
- [ ] `npm test` et `npm run check` passent.
- [ ] Le guide d’installation n’expose pas de secret réel.

**Test automatique :** depuis `Solution/`, exécuter `npm test`.

[[Projets/04 - ProjectHub/05 - Evaluation|Barème]]
