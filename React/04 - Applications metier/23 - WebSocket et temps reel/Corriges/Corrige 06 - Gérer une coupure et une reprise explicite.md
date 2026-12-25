# Corrigé 23.06 — Gérer une coupure et une reprise explicite

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```tsx
const [generation,reconnect]=useReducer(x=>x+1,0);
const onOpen=useCallback(()=>{
 void queryClient.invalidateQueries({queryKey:['files',projectId]});
},[queryClient,projectId]);
// useProjectSocket(projectId,enabled,onEvent,onOpen,generation)
// <button onClick={reconnect}>Reconnecter</button>
```

## Explication

WebSocket n’est pas une file durable : une déconnexion peut faire manquer des événements. La requête HTTP restaure l’état complet.

## Vérification

Après arrêt et redémarrage de l’API, l’action Reconnecter ne crée pas plusieurs sockets.

## Erreur fréquente

Ne programmer aucune reconnexion instantanée infinie en cas de panne.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/23 - WebSocket et temps reel/TP/TP 06 - Gérer une coupure et une reprise explicite|Retour au TP]] · [[04 - Applications metier/23 - WebSocket et temps reel/00 - Parcours|Parcours du chapitre]]
