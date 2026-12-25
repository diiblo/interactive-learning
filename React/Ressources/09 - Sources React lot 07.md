# Sources — React Lot 07

**Sources externes complémentaires** (la formation est rédigée à partir des notions React déjà acquises et des références suivantes, consultées pour les aspects de sécurité et de tableaux de bord) :

- [OWASP — Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) : cookies, session, attributs HttpOnly / Secure / SameSite et CSRF.
- [OWASP — HTML5 Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html) : limites de localStorage pour les données sensibles.
- [React Router — Authentication and Authorization](https://reactrouter.com/start/framework/data-loading) : contrôle d’accès serveur (modes framework) et limites des protections de chargement de routes.
- [React Router — Middleware](https://reactrouter.com/how-to/middleware) : autorisations serveur sur les actions et loaders.
- [TanStack Query — Overview](https://tanstack.com/query/latest/docs/framework/react/overview) : `useQuery`, cache et identifiants de requêtes.
- [TanStack Table — Pagination Guide (v8)](https://tanstack.com/table/v8/docs/guide/pagination) : pagination client vs serveur. Le lot montre une version HTML native avant d'introduire une bibliothèque de tableau.

## Précision importante

Le code d'exemple est un **laboratoire local** utilisant Node `http`, React Router en mode client (BrowserRouter) et TanStack Query. Les mécanismes serveur décrits par la documentation React Router en mode framework illustrent la nécessité du contrôle serveur, **sans prétendre être directement exécutables dans l'application client du lot**.
