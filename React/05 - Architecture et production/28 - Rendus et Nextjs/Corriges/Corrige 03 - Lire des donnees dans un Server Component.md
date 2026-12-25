# Corrigé 03 — Lire des donnees dans un Server Component

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

La liste publique des projets doit être fournie sans requête JavaScript supplémentaire depuis le navigateur. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

```ts
// lib/projects.ts
export const projects = [
  {id:'p1', title:'WorkBoard'},
  {id:'p2', title:'ShopFlow'}
] as const;
```
```tsx
// app/projects/page.tsx
import { projects } from '../../lib/projects';
export default function ProjectsPage(){
  return <main><h1>Projets publics</h1><ul>
    {projects.map(p=><li key={p.id}>{p.title}</li>)}
  </ul></main>;
}
```
Les données sont ici locales et publiques. Pour une liste privée, récupérer et autoriser l’accès **sur le serveur** avant de renvoyer le résultat.

## Recette

Compare le code source HTML initial et le DOM de la page ; note ce qui est présent sans clic.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/28 - Rendus et Nextjs/TP/TP 03 - Lire des donnees dans un Server Component|Revenir à l'énoncé]] · [[05 - Architecture et production/28 - Rendus et Nextjs/00 - Parcours|Retour au chapitre]]
