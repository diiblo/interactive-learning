# Corrigé 23.02 — Décoder un événement avec validation

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```ts
type ProjectEvent={type:'file:added';projectId:number;at:string};
export function parseProjectEvent(raw:string):ProjectEvent|null{
 try{
  const x:unknown=JSON.parse(raw);
  if(typeof x==='object'&&x!==null&&'type'in x&&x.type==='file:added'
   &&'projectId'in x&&Number.isSafeInteger(x.projectId)&&x.projectId>0
   &&'at'in x&&typeof x.at==='string')return x as ProjectEvent;
 }catch{/* message illisible */}
 return null;
}
```

## Explication

Les données WebSocket restent des entrées externes non typées, même si TypeScript donne un modèle aux messages attendus.

## Vérification

`{"type":"file:added","projectId":1,"at":"2026-01-01"}` accepté ; `[]` rejeté.

## Erreur fréquente

Ne fais pas `JSON.parse(event.data) as Event` sans validation.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/23 - WebSocket et temps reel/TP/TP 02 - Décoder un événement avec validation|Retour au TP]] · [[04 - Applications metier/23 - WebSocket et temps reel/00 - Parcours|Parcours du chapitre]]
