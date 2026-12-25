# Corrigé 24.01 — Distinguer erreurs HTTP et réseau

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```tsx
class ApiError extends Error{constructor(public status:number,message:string){super(message);}}
async function requestJson<T>(url:string):Promise<T>{
 let response:Response;
 try{response=await fetch(url,{credentials:'same-origin'});}
 catch{throw new Error('Réseau indisponible');}
 const body=await response.json().catch(()=>null);
 if(!response.ok)throw new ApiError(response.status,
  body&&typeof body.error==='string'?body.error:'Opération refusée');
 return body as T;
}
```

## Explication

`fetch` ne lance pas une exception simplement parce que le serveur renvoie HTTP 403.

## Vérification

API arrêtée -> erreur réseau ; projet interdit -> ApiError 403.

## Erreur fréquente

Ne traite pas toute exception comme une erreur de mot de passe.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/24 - Erreurs et securite/TP/TP 01 - Distinguer erreurs HTTP et réseau|Retour au TP]] · [[04 - Applications metier/24 - Erreurs et securite/00 - Parcours|Parcours du chapitre]]
