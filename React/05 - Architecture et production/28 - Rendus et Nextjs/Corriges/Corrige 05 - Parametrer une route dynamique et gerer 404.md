# Corrigé 05 — Parametrer une route dynamique et gerer 404

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

Les projets publics doivent être consultables sur `/projects/p1` et produire 404 pour un identifiant inconnu. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

```tsx
import {notFound} from 'next/navigation';
import {projects} from '../../../lib/projects';
export function generateStaticParams(){
 return projects.map(p=>({id:p.id}));
}
export default async function ProjectPage({params}:{params:Promise<{id:string}>}){
 const {id}=await params;
 const project=projects.find(p=>p.id===id);
 if(!project) notFound();
 return <main><h1>{project.title}</h1><p>Projet public</p></main>;
}
```
Ne déduis pas du seul `generateStaticParams` les règles de cache de toute l’application : vérifie la sortie de `next build`.

## Recette

`/projects/p1` affiche un titre ; `/projects/does-not-exist` doit renvoyer 404.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/28 - Rendus et Nextjs/TP/TP 05 - Parametrer une route dynamique et gerer 404|Revenir à l'énoncé]] · [[05 - Architecture et production/28 - Rendus et Nextjs/00 - Parcours|Retour au chapitre]]
