# TP 03 — Lire des donnees dans un Server Component

**Chapitre 28 · Niveau : Application · Durée indicative : 30 min**

## Situation

La liste publique des projets doit être fournie sans requête JavaScript supplémentaire depuis le navigateur.

## Avant de commencer

- Lire [[05 - Architecture et production/28 - Rendus et Nextjs/01 - Cours|le cours]] et [[05 - Architecture et production/28 - Rendus et Nextjs/02 - Demonstration|la démonstration]].
- Travaille dans **ta propre copie** du code fourni. Note les commandes et les résultats.
- N'ouvre pas la correction avant d'avoir tenté le TP.

## Travail demandé

1. Crée `lib/projects.ts` exportant un tableau typé de projets publics.
2. Affiche ces projets depuis `app/projects/page.tsx`.
3. N’ajoute ni `useEffect` ni `useState` sur cette page.
4. Explique quelles données seraient interdites dans la liste envoyée au navigateur.

## Critères de réussite

- [ ] La page liste les titres en HTML.
- [ ] Les données ne contiennent ni mot de passe ni secret.
- [ ] L’utilisation de Server Component est justifiée.

## À vérifier

Compare le code source HTML initial et le DOM de la page ; note ce qui est présent sans clic.

## Corrigé

[[05 - Architecture et production/28 - Rendus et Nextjs/Corriges/Corrige 03 - Lire des donnees dans un Server Component|Voir le corrigé du TP 03]]
