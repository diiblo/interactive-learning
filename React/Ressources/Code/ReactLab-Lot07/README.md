# ReactLab — Lot 07 : sessions, rôles et tableaux de bord

Cette solution est un **laboratoire local**. Elle ne doit pas être déployée en production. Les comptes, données et mots de passe sont fictifs ; les sessions en mémoire disparaissent au redémarrage.

## Démarrer

Nécessite Node.js compatible Vite 7 (Node 20.19+ ou 22.12+).

```bash
npm install
npm run api       # Terminal 1 ; 127.0.0.1:8787
npm run dev       # Terminal 2 ; URL affichée par Vite
npm run test:api  # Vérification API sans Vite
npm run build     # Vérifie TypeScript et compile le client
```

**Comptes locaux** : `demo@local.test` / `demo1234` (membre) ; `admin@local.test` / `admin1234` (administrateur). Ne réutilise ces mots de passe nulle part.

## Fonctionnement

- `GET /api/csrf` : jeton anti-CSRF et cookie de démonstration.
- `POST /api/login` : vérifie les identifiants, pose un cookie de session `HttpOnly`.
- `GET /api/me` : renvoie l'utilisateur connecté ou `null`.
- `POST /api/logout` : détruit la session et expire le cookie.
- `GET /api/dashboard` : réservé aux sessions actives ; données limitées au membre ou globales pour l'admin ; filtrage/tri/pagination côté serveur.
- `GET /api/admin/audit` : réservé au rôle admin **sur le serveur**.

Le proxy Vite permet d'appeler `/api` depuis le même origin. Le cookie de session est `HttpOnly`, `SameSite=Lax` et devient `Secure` sous HTTPS. En production il faut HTTPS systématique, CSRF renforcé, vrais utilisateurs en base, anti-brute force, journaux et stockage partagé des sessions. La vérification Origin du serveur local autorise l'absence d'Origin pour les tests Node : ce n'est pas une architecture de production.

## Parcours recommandé

1. Démarrer l'API et le client ; ouvrir un compte membre.
2. Aller au tableau de bord ; comparer recherche, tri et pagination.
3. Tenter directement `GET /api/admin/audit` en compte membre : HTTP 403.
4. Ouvrir l'application avec le compte admin : le lien Administration apparaît et l'API autorise le rapport.
5. Se déconnecter ; recharger la page et vérifier que l'accès est perdu.

Le tableau de bord et les données de l'API constituent un exemple d'entraînement, pas un système de production prêt à héberger.
