# Chapitre 24 — Erreurs, exceptions et sécurité frontend/backend

## Objectifs

Distinguer erreur réseau, réponse HTTP refusée, erreur de validation et crash de rendu. Mettre en place une réponse utilisateur claire, journaliser sans secrets et comprendre les limites de la sécurité frontend.

## 1. Classer une erreur avant de l'afficher

| Incident | Exemple | Réaction de l'interface |
|---|---|---|
| Réseau | Serveur arrêté | Réessayer, conserver la saisie |
| 400 / 422 | Fichier ou champ invalide | Expliquer le champ ou format attendu |
| 401 | Session expirée | Proposer de se reconnecter |
| 403 | Permission insuffisante | Afficher « accès interdit », sans masquer l'échec |
| 404 | Projet inconnu | Afficher « introuvable » |
| 413 | Fichier trop volumineux | Demander un document plus petit |
| 500 | Erreur serveur | Message neutre et identifiant de suivi si disponible |

Un simple `fetch` **ne rejette pas** sa promesse sur un HTTP 404/500. Tu dois vérifier `response.ok`. En revanche, un échec DNS/réseau rejette généralement la promesse.

## 2. Une erreur typée

```ts
export class ApiError extends Error {
  constructor(public status:number,message:string){super(message);}
}
export async function jsonOrThrow<T>(res:Response):Promise<T>{
  const body:unknown=await res.json().catch(()=>null);
  if(!res.ok){
    const message=typeof body==='object'&&body!==null&&'error' in body
      &&typeof body.error==='string' ? body.error : 'Opération impossible';
    throw new ApiError(res.status,message);
  }
  return body as T;
}
```

## 3. Error Boundary : une protection du rendu

Une **Error Boundary** affiche une interface de secours si un composant descendant échoue au rendu. Elle **ne capture pas automatiquement** les erreurs des `onClick` ni la plupart des opérations asynchrones : celles-ci nécessitent `try/catch`, états d'erreur et messages adaptés.

```tsx
import React from 'react';
export class AppErrorBoundary extends React.Component<React.PropsWithChildren,
 {failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){return this.state.failed
   ? <div role="alert">Une section n'a pas pu s'afficher. <button onClick={()=>this.setState({failed:false})}>Réessayer</button></div>
   : this.props.children;}
}
```

## 4. Sécurité : le serveur tranche

- **Authentification** : l'API reconnaît la session ; l'interface ne vérifie qu'une vue de cet état.
- **Autorisation** : chaque route API vérifie le propriétaire ou les membres du projet ; retirer un bouton dans React est purement ergonomique.
- **CSRF** : avec des cookies, les mutations protégées doivent employer une stratégie anti-CSRF adaptée ; `SameSite` ne suffit pas toujours.
- **XSS** : React échappe normalement le texte rendu, mais n'interpole jamais du HTML arbitraire dans `dangerouslySetInnerHTML`. Attention aussi aux URL et contenus importés.
- **Fichiers** : revalider type, taille et droits côté serveur ; limiter l'usage des données reçues.
- **Logs** : ne jamais enregistrer mots de passe, cookies de session, jetons CSRF ou contenu privé sans nécessité.

## 5. Frontières des démos

Le serveur TeamSpace est **local et pédagogique** : mémoire volatile, utilisateurs fictifs, pas de rotation de sessions, pas de limitation élaborée du débit, pas de base persistante ni de scan antivirus. Cela démontre les principes, **pas une sécurité suffisante pour la production**.

## 6. Tests de panne

Dans TeamSpace : arrêt de l'API pendant une action, envoi d'un fichier interdit, accès à un projet d'autrui, session expirée, WebSocket fermé, JSON inattendu. Pour chaque cas, vérifie que l'application n'affiche pas un faux succès et ne perd pas silencieusement les données saisies.

## Bilan

**Une application robuste reconnaît l'échec, le signale clairement et refuse toute action non autorisée sur le serveur.** Ce chapitre termine la partie métier et prépare le projet TeamSpace.
