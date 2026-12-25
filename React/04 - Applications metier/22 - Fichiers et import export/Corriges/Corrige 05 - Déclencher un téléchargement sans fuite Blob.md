# Corrigé 22.05 — Déclencher un téléchargement sans fuite Blob

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```ts
export function downloadCsv(csv:string){
 const blob=new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'});
 const url=URL.createObjectURL(blob);
 const a=document.createElement('a');a.href=url;a.download='projets.csv';
 document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
```

## Explication

L’URL temporaire donne accès au Blob en mémoire ; elle doit être libérée après l’utilisation. Pour un aperçu long, révoquer au nettoyage du composant.

## Vérification

Le navigateur propose `projets.csv` et le document s’ouvre dans un tableur.

## Erreur fréquente

Ne révoque pas l’URL immédiatement avant que le navigateur traite le clic.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/22 - Fichiers et import export/TP/TP 05 - Déclencher un téléchargement sans fuite Blob|Retour au TP]] · [[04 - Applications metier/22 - Fichiers et import export/00 - Parcours|Parcours du chapitre]]
