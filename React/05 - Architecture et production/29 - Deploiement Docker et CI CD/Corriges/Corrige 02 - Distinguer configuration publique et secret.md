# Corrigé 02 — Distinguer configuration publique et secret

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

Un collègue propose `VITE_ADMIN_TOKEN=...` pour appeler une API privée. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

```env
# .env.example (public)
VITE_API_BASE_URL=/api
```
```ts
export const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '/api';
```
`.gitignore` : `*.local` et `.env.local`. Un vrai secret (clé de service, secret de session) n’appartient jamais à `import.meta.env` dans une application React compilée pour le navigateur.

## Recette

Cherche dans les assets compilés une valeur VITE publique ; comprends qu’elle est visible par les utilisateurs.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/29 - Deploiement Docker et CI CD/TP/TP 02 - Distinguer configuration publique et secret|Revenir à l'énoncé]] · [[05 - Architecture et production/29 - Deploiement Docker et CI CD/00 - Parcours|Retour au chapitre]]
