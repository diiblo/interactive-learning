# TP 02 — Distinguer configuration publique et secret

**Chapitre 29 · Niveau : Application · Durée indicative : 30 min**

## Situation

Un collègue propose `VITE_ADMIN_TOKEN=...` pour appeler une API privée.

## Avant de commencer

- Lire [[05 - Architecture et production/29 - Deploiement Docker et CI CD/01 - Cours|le cours]] et [[05 - Architecture et production/29 - Deploiement Docker et CI CD/02 - Demonstration|la démonstration]].
- Travaille dans **ta propre copie** du code fourni. Note les commandes et les résultats.
- N'ouvre pas la correction avant d'avoir tenté le TP.

## Travail demandé

1. Crée `.env.example` avec une URL API publique.
2. Écris un module frontend lisant `import.meta.env.VITE_API_BASE_URL`.
3. Explique où le token privé doit être vérifié et stocké.
4. Ajoute `.env.local` au `.gitignore` et supprime tout secret du code client.

## Critères de réussite

- [ ] Aucun secret dans la variable VITE.
- [ ] Séparation configuration client et serveur comprise.
- [ ] Exemple `.env.example` présent.

## À vérifier

Cherche dans les assets compilés une valeur VITE publique ; comprends qu’elle est visible par les utilisateurs.

## Corrigé

[[05 - Architecture et production/29 - Deploiement Docker et CI CD/Corriges/Corrige 02 - Distinguer configuration publique et secret|Voir le corrigé du TP 02]]
