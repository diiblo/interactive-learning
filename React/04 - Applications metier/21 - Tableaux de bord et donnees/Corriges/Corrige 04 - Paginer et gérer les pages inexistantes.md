# Corrigé 21.04 — Paginer et gérer les pages inexistantes

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```ts
function paginate<T>(rows:T[],requestedPage:number,pageSize=4){
 const totalPages=Math.max(1,Math.ceil(rows.length/pageSize));
 const page=Number.isSafeInteger(requestedPage)
  ?Math.min(Math.max(requestedPage,1),totalPages):1;
 return {items:rows.slice((page-1)*pageSize,page*pageSize),page,totalPages};
}
```

## Pourquoi cette solution ?

La borne évite les pages négatives et les pages trop lointaines. Le dernier résultat peut être vide.

## Comment la vérifier ?

Teste une liste vide, 9 lignes/page 3 et une page demandée 100.

## Piège fréquent

L’API doit refuser ou normaliser les valeurs absurdes sans planter.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/21 - Tableaux de bord et donnees/TP/TP 04 - Paginer et gérer les pages inexistantes|Retour au TP]] · [[04 - Applications metier/21 - Tableaux de bord et donnees/00 - Parcours|Parcours du chapitre]]
