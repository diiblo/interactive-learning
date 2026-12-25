# Corrigé 20.02 — Créer une route privée avec Outlet

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```tsx
function ProtectedRoute(){
 const {user,loading}=useAuth();
 const location=useLocation();
 if(loading)return <p role="status">Vérification…</p>;
 if(!user)return <Navigate to="/connexion" state={{from:location.pathname}} replace/>;
 return <Outlet/>;
}
// <Route element={<ProtectedRoute/>}> ... routes privées ... </Route>
```

## Pourquoi cette solution ?

`Outlet` affiche la route enfant seulement après résolution de l’authentification.

## Comment la vérifier ?

Recharge directement l’URL privée en état déconnecté puis connecté.

## Piège fréquent

Ne confonds pas `loading=false` avec « session valide ».

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/20 - Roles permissions et routes/TP/TP 02 - Créer une route privée avec Outlet|Retour au TP]] · [[04 - Applications metier/20 - Roles permissions et routes/00 - Parcours|Parcours du chapitre]]
