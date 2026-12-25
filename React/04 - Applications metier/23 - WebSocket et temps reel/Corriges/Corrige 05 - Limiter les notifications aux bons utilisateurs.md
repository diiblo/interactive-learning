# Corrigé 23.05 — Limiter les notifications aux bons utilisateurs

## Solution de référence

Fragment principal à intégrer dans le fichier indiqué dans l'énoncé. Importe les Hooks, types ou fonctions nécessaires depuis React et les modules du projet.

```ts
// Dans l'upgrade WebSocket serveur (schéma de principe):
const user=getSessionFromRequest(req);
const project=projects.find(p=>p.id===projectId);
if(!user||!project||!canRead(user,project)){
 socket.write('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
 socket.destroy();return;
}
// À la diffusion : sélectionner uniquement les sockets autorisées pour ce projet.
```

## Explication

L’autorisation s’applique AVANT de connecter le socket et à chaque diffusion. Le client ne peut pas s’abonner librement à tous les salons.

## Vérification

Membre sur projet 9 -> upgrade refusé ; admin sur projet 9 -> accès valide.

## Erreur fréquente

Une URL secrète ou difficile à deviner ne remplace pas les contrôles d’accès.

## Prolongement

1. Reproduis le résultat avec une donnée différente.
2. Décris à voix haute **pourquoi** la solution fonctionne.
3. Refais l'exercice sans copier le corrigé.
4. Pour les ateliers multi-fichiers, consulte `Projets/03 - TeamSpace/Code` : le fragment ci-dessus montre le mécanisme ciblé, pas nécessairement tous les imports et composants.

[[04 - Applications metier/23 - WebSocket et temps reel/TP/TP 05 - Limiter les notifications aux bons utilisateurs|Retour au TP]] · [[04 - Applications metier/23 - WebSocket et temps reel/00 - Parcours|Parcours du chapitre]]
