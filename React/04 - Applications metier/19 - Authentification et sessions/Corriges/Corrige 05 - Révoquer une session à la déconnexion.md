# Corrigé 19.05 — Révoquer une session à la déconnexion

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```tsx
async function logout(){
  await api.logout(); // POST /api/logout avec protection CSRF
  setUser(null);
}
// Depuis Layout :
await logout();
navigate('/connexion',{replace:true});
```

## Pourquoi cette solution ?

On efface `user` uniquement après confirmation de l’API. Sans réponse positive, on signale l’échec.

## Comment la vérifier ?

Après la déconnexion, un GET direct sur `/api/dashboard` doit répondre 401.

## Piège fréquent

Ne te contente pas de masquer la barre de navigation : la session serveur pourrait rester valide.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/19 - Authentification et sessions/TP/TP 05 - Révoquer une session à la déconnexion|Retour au TP]] · [[04 - Applications metier/19 - Authentification et sessions/00 - Parcours|Parcours du chapitre]]
