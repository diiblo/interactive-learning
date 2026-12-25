# Corrigé 19.03 — Reconstituer AuthProvider

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```tsx
const [user,setUser] = useState<User|null>(null);
const [loading,setLoading] = useState(true);
useEffect(()=>{
  let active=true;
  api.me().then(({user})=>{if(active)setUser(user);})
    .catch(()=>{if(active)setUser(null);})
    .finally(()=>{if(active)setLoading(false);});
  return ()=>{active=false;};
},[]);
```

## Pourquoi cette solution ?

`loading` empêche la redirection pendant la vérification de la session. `active` évite une mise à jour tardive après démontage.

## Comment la vérifier ?

Recharge une route protégée : l’écran attend la réponse de `/api/me`.

## Piège fréquent

Ne place pas `user` dans les dépendances de cet effet : cela provoquerait des relectures inutiles.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/19 - Authentification et sessions/TP/TP 03 - Reconstituer AuthProvider|Retour au TP]] · [[04 - Applications metier/19 - Authentification et sessions/00 - Parcours|Parcours du chapitre]]
