# Corrigé 23.03 — Créer un hook de connexion nettoyé

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```tsx
const onEvent=useCallback((event:ProjectEvent)=>{
 if(event.projectId===projectId)
  queryClient.invalidateQueries({queryKey:['files',projectId]});
},[projectId,queryClient]);
useProjectSocket(projectId,Boolean(user),onEvent);
// Dans le hook: useEffect(() => { const s=new WebSocket(url); ...;
// return () => { s.close(); }; }, [url,onEvent]);
```

## Explication

On stabilise `onEvent` afin que la connexion ne soit pas recréée à chaque changement d’état sans rapport.

## Vérification

Changer de projet ferme le socket précédent ; la liste suit le nouvel identifiant.

## Erreur fréquente

Éviter `useEffect(...,[])` lorsque l’URL ou le projet varie.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/23 - WebSocket et temps reel/TP/TP 03 - Créer un hook de connexion nettoyé|Retour au TP]] · [[04 - Applications metier/23 - WebSocket et temps reel/00 - Parcours|Parcours du chapitre]]
