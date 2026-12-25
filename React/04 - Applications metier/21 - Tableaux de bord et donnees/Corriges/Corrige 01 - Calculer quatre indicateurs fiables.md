# Corrigé 21.01 — Calculer quatre indicateurs fiables

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```ts
type Row={status:'active'|'done';effort:number};
function summary(rows:Row[]){return {
 total:rows.length,
 active:rows.filter(r=>r.status==='active').length,
 done:rows.filter(r=>r.status==='done').length,
 totalEffort:rows.reduce((sum,r)=>sum+r.effort,0),
};}
// summary([]) => {total:0,active:0,done:0,totalEffort:0}
```

## Pourquoi cette solution ?

Cette fonction ne dépend ni du DOM ni du chargement réseau ; elle est testable isolément.

## Comment la vérifier ?

Teste `[]` et un tableau mixte ; aucune division par zéro.

## Piège fréquent

Ne calcule jamais un indicateur sur des projets que le membre ne peut pas consulter.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/21 - Tableaux de bord et donnees/TP/TP 01 - Calculer quatre indicateurs fiables|Retour au TP]] · [[04 - Applications metier/21 - Tableaux de bord et donnees/00 - Parcours|Parcours du chapitre]]
