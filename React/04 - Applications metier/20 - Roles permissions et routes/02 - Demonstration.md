# Démonstration guidée — Un lien masqué n'est pas une autorisation

1. Lance `npm run api` puis `npm run dev` dans ReactLab V7.
2. Connecte-toi comme membre : `demo@local.test` / `demo1234`.
3. Vérifie que le lien **Administration** n'est pas affiché.
4. Tape manuellement `/administration`. Le routeur montre « Accès interdit ».
5. Dans l'onglet Réseau, observe une tentative de `GET /api/admin/audit` ou utilise le test Node fourni. La réponse est **403**, même lorsque le membre connaît l'URL.
6. Compare `GET /api/dashboard` pour les comptes membre et admin : le premier n'a que les projets de son propriétaire ; le second peut avoir une vue globale.
7. Déconnecte-toi et répète une requête API : HTTP **401**.

**Question :** pourquoi une redirection React qui fonctionne parfaitement ne garantit-elle toujours pas l'absence de fuite des données ?

**Critère de réussite :** tu prouves le refus par une réponse de l'API et non par l'absence de lien dans le menu.
