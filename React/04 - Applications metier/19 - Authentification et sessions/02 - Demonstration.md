# Démonstration guidée — Session persistante au rechargement

**Objectif :** comprendre les requêtes réseau derrière le formulaire de connexion.

1. Ouvre `Ressources/Code/ReactLab-Lot07`, lance `npm install`, `npm run api`, puis `npm run dev`.
2. Dans le navigateur, ouvre **Réseau** et coche « Conserver le journal ».
3. Charge `/connexion`. Connecte-toi avec `demo@local.test` / `demo1234`.
4. Repère **GET `/api/csrf`**, puis **POST `/api/login`**. Le second renvoie les données de profil sans le mot de passe.
5. Repère le cookie de session dans l'onglet Application → Cookies. Vérifie `HttpOnly` et `SameSite` ; ne cherche pas à lire le cookie via JavaScript.
6. Recharge `/tableau-de-bord`. Observe **GET `/api/me`** : l'API restaure la session.
7. Clique « Déconnexion » puis recharge la page. L'accès est perdu.

**À comprendre :** le navigateur conserve le cookie, le serveur conserve l'identité, React conserve temporairement une copie de l'état utilisateur.

**Défi :** coupe l'API puis recharge la page. Explique pourquoi l'UI affiche un état de chargement puis une absence de session, plutôt que d'inventer une connexion.

**Vérification :** aucune donnée sensible ou mot de passe n'apparaît dans l'URL ni dans `localStorage`.
