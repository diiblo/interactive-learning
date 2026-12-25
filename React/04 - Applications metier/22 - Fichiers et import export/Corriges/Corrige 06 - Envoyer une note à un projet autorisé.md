# Corrigé 22.06 — Envoyer une note à un projet autorisé

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```ts
async function submit(file:File,projectId:number){
 const problem=validateTextFile(file);
 if(problem)throw Error(problem);
 await api.addFile(projectId,file); // POST authentifié + CSRF ; voir source complète
 await queryClient.invalidateQueries({queryKey:['files',projectId]});
}
// try{await submit(file,1);setMessage('Ajout effectué')}
// catch(e){setMessage(e instanceof Error?e.message:'Échec')}
```

## Explication

Une mutation attendue doit terminer avant de confirmer le succès. Le serveur revérifie droits, type et taille.

## Vérification

Un membre peut joindre une note à son projet, mais obtient 403 sur le projet privé de l’admin.

## Erreur fréquente

Ne sauvegarde jamais un document privé dans `localStorage` pour contourner un échec réseau.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/22 - Fichiers et import export/TP/TP 06 - Envoyer une note à un projet autorisé|Retour au TP]] · [[04 - Applications metier/22 - Fichiers et import export/00 - Parcours|Parcours du chapitre]]
