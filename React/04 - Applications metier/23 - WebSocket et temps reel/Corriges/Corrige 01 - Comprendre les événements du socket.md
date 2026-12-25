# Corrigé 23.01 — Comprendre les événements du socket

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```tsx
useEffect(()=>{
 const socket=new WebSocket('ws://127.0.0.1:8787/ws?projectId=1');
 const opened=()=>setStatus('connecté');
 const closed=()=>setStatus('déconnecté');
 const failed=()=>setStatus('erreur');
 socket.addEventListener('open',opened);socket.addEventListener('close',closed);
 socket.addEventListener('error',failed);
 return()=>{socket.removeEventListener('open',opened);socket.removeEventListener('close',closed);socket.removeEventListener('error',failed);socket.close();};
},[]);
```

## Explication

La connexion WebSocket est une ressource externe ; le nettoyage est indispensable.

## Vérification

Déconnecter le serveur fait passer le composant à « déconnecté ». Aucun socket ne reste ouvert après démontage.

## Erreur fréquente

Une connexion refusée n’est pas synonyme d’absence de permissions ; voir le statut serveur.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/23 - WebSocket et temps reel/TP/TP 01 - Comprendre les événements du socket|Retour au TP]] · [[04 - Applications metier/23 - WebSocket et temps reel/00 - Parcours|Parcours du chapitre]]
