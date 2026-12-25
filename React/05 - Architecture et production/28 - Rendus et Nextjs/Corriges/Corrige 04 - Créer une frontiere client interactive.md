# Corrigé 04 — Créer une frontiere client interactive

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

Chaque projet public possède un bouton favori purement local à l interface. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

```tsx
// components/FavoriteButton.tsx
'use client';
import {useState} from 'react';
export function FavoriteButton({id}:{id:string}){
 const [selected,setSelected]=useState(false);
 return <button type="button" aria-pressed={selected}
   onClick={()=>setSelected(v=>!v)}>
   {selected?'Retirer':'Ajouter'} {id} aux favoris
 </button>;
}
```
```tsx
// Dans app/projects/page.tsx (Server Component)
import {FavoriteButton} from '../../components/FavoriteButton';
// ... {projects.map(p=><li key={p.id}>{p.title} <FavoriteButton id={p.id}/></li>)}
```
Cette interaction n’écrit dans aucune API et repart de zéro au rechargement.

## Recette

Teste deux favoris indépendants et la navigation clavier.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/28 - Rendus et Nextjs/TP/TP 04 - Créer une frontiere client interactive|Revenir à l'énoncé]] · [[05 - Architecture et production/28 - Rendus et Nextjs/00 - Parcours|Retour au chapitre]]
