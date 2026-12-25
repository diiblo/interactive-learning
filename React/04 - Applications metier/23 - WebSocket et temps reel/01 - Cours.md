# Chapitre 23 — Temps réel avec WebSocket

## Objectifs

Ouvrir une communication bidirectionnelle, afficher les états de connexion, nettoyer les abonnements React et synchroniser des événements entre deux navigateurs. Appliquer les autorisations côté serveur avant et pendant la diffusion.

## 1. HTTP et WebSocket répondent à des besoins différents

- `fetch()` envoie une requête et reçoit une réponse : idéal pour lire ou enregistrer les données de référence.
- WebSocket maintient un canal bidirectionnel pour recevoir **sans attendre un nouveau fetch**.
- La connexion ne remplace ni l'authentification, ni les contrôles d'accès ni la persistance : on conserve l'API HTTP pour les actions métier.

Cas d'usage : nouvelle activité sur un projet, ajout d'un fichier, changement de tâche, présence utilisateur. Évite WebSocket quand un rafraîchissement manuel suffit.

## 2. Comprendre le cycle de vie

```ts
const socket = new WebSocket('ws://127.0.0.1:8787/ws');
socket.addEventListener('open',()=>console.log('Connecté'));
socket.addEventListener('message',event=>{
  try {const payload=JSON.parse(event.data);console.log(payload.type);}
  catch {console.warn('Message non conforme');}
});
socket.addEventListener('close',()=>console.log('Déconnecté'));
socket.addEventListener('error',()=>console.log('Erreur réseau'));
// fermer quand l'interface n'en a plus besoin : socket.close()
```

En production sur un site HTTPS, utilise **`wss://`**, pas `ws://`.

## 3. Un Hook React et son nettoyage

L'ouverture et la fermeture d'une connexion sont des **effets externes**, donc `useEffect` convient. Définis des dépendances stables et retourne un nettoyage. En mode développement avec StrictMode, un montage peut être suivi d'un démontage puis d'un nouveau montage : la fermeture doit être correcte.

```tsx
useEffect(()=>{
  if(!enabled)return;
  const socket=new WebSocket(wsUrl);
  const onMessage=(event:MessageEvent)=>{
    try { onEvent(JSON.parse(String(event.data))); } catch { /* ne pas casser l'UI */ }
  };
  socket.addEventListener('message',onMessage);
  return ()=>{socket.removeEventListener('message',onMessage);socket.close();};
},[enabled,wsUrl,onEvent]);
```

Si `onEvent` est recréée à chaque rendu, la connexion redémarre. `useCallback` ou un `ref` peuvent stabiliser l'appel ; n'ignore pas arbitrairement les dépendances du Hook.

## 4. Événements métiers et cache TanStack Query

Diffuser une **notification** `{type:'file:added',projectId,at}` plutôt que le contenu privé d'un document. Quand un message autorisé arrive, invalide la requête du projet :

```ts
queryClient.invalidateQueries({queryKey:['files', projectId]});
```

Le nouveau `GET` est toujours contrôlé par le serveur ; une notification ne constitue jamais un droit d'accès.

## 5. Autoriser la connexion ET chaque salon

Avec des cookies de session, le navigateur peut envoyer ses cookies à l'ouverture du WebSocket. L'API doit :

1. vérifier `Origin` lors de la requête d'upgrade ;
2. retrouver une session active ;
3. contrôler l'accès du compte au projet demandé ;
4. vérifier le périmètre **de chaque événement** diffusé ;
5. retirer les clients à la fermeture/expiration de session.

Un membre ne reçoit pas les notifications d'un projet privé d'un autre membre. Dans le laboratoire, l'abonnement est limité à un projet précis au moyen d'une URL telle que `/ws?projectId=1` ; le projet doit être autorisé.

## 6. Robustesse

- Affiche `connexion`, `connecté`, `déconnecté` et un bouton Réessayer explicite.
- Évite les reconnexions frénétiques ; en production, préfère un délai exponentiel avec aléa et limite d'essais.
- Ne suppose pas que le canal transporte tous les messages sans perte : après reconnexion, recharge les données via HTTP.
- La WebSocket API du navigateur ne gère pas la **backpressure** : limite la taille et la fréquence des messages sur le serveur.
- Ferme le socket et nettoie les écouteurs au démontage ou à la déconnexion.

## Bilan

Une bonne architecture sépare **commandes HTTP fiables** et **notifications temps réel**, puis vérifie les droits à chaque frontière. La démonstration et les six TP vont de la première connexion à un flux d'activité par projet.
