# Aide-mémoire — Lot 07

| Besoin | Solution | Où la règle s'applique |
|---|---|---|
| Connaître l'utilisateur | `GET /api/me` | Serveur + état React |
| Ouvrir une session | `POST /api/login`, cookie `HttpOnly` | Serveur |
| Fermer une session | `POST /api/logout`, révocation | Serveur |
| Éviter une redirection prématurée | `loading` dans `AuthProvider` | React |
| Masquer une route dans l'interface | `ProtectedRoute`, `AdminRoute` | React (UX seulement) |
| Protéger des données | Vérifier session et rôle, filtrer par propriétaire | Serveur |
| Requête interdite sans session | HTTP **401** | Serveur |
| Utilisateur connecté sans droit | HTTP **403** | Serveur |
| Rafraîchir des données | Clé `useQuery` avec utilisateur, filtres, tri, page | React |
| Paginer correctement | Autoriser → filtrer → trier → découper | Serveur |

## Check-list avant de passer au lot 08

- [ ] Je peux expliquer pourquoi un lien caché ne bloque pas une requête HTTP.
- [ ] Je sais refuser un appel API en 401 ou 403.
- [ ] Je sais vérifier que les projets d'autrui ne sont pas envoyés au navigateur.
- [ ] Je sais comparer les données de deux utilisateurs.
- [ ] Je peux calculer KPI, filtre, tri et pagination sans divergence.
- [ ] Je n'ai pas stocké de jeton de session dans localStorage.

**Attention :** les comptes et sessions du laboratoire sont fictifs, uniquement pour développement local.
