# Corrigé 20.03 — Restreindre la page administration

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```tsx
function AdminRoute(){
 const {user}=useAuth();
 return user?.role==='admin'?<Outlet/>:<Navigate to="/interdit" replace/>;
}
// <Route element={<ProtectedRoute/>}>
//   <Route element={<AdminRoute/>}><Route path="administration" element={<AdminPage/>}/></Route>
// </Route>
```

## Pourquoi cette solution ?

La composition des routes évite de répéter la logique de session et de rôle dans chaque page.

## Comment la vérifier ?

Saisis l’URL à la main en compte membre : tu dois voir Interdit.

## Piège fréquent

Cette barrière React ne remplace pas le 403 de `/api/admin/audit`.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/20 - Roles permissions et routes/TP/TP 03 - Restreindre la page administration|Retour au TP]] · [[04 - Applications metier/20 - Roles permissions et routes/00 - Parcours|Parcours du chapitre]]
