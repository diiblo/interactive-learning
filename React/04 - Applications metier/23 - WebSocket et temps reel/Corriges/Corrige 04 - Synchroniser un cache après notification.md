# Corrigé 23.04 — Synchroniser un cache après notification

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```tsx
const onEvent=useCallback((event:ProjectEvent)=>{
 if(event.type==='file:added'&&event.projectId===projectId){
  void queryClient.invalidateQueries({queryKey:['files',projectId]});
 }
},[projectId,queryClient]);
```

## Explication

Le serveur applique à nouveau les permissions lors du GET qui suit l’invalidation ; c’est plus sûr que de faire confiance au contenu du message.

## Vérification

Un upload depuis l’onglet A actualise automatiquement la liste dans B.

## Erreur fréquente

Éviter `queryClient.invalidateQueries()` sans clé : cela recharge toutes les requêtes inutilement.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/23 - WebSocket et temps reel/TP/TP 04 - Synchroniser un cache après notification|Retour au TP]] · [[04 - Applications metier/23 - WebSocket et temps reel/00 - Parcours|Parcours du chapitre]]
