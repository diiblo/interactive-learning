# Corrigé 21.03 — Trier sans mutation accidentelle

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```ts
type Row={id:number;title:string;effort:number};
function sortRows(rows:Row[],mode:'title'|'effort_desc'){
 return [...rows].sort(mode==='title'
   ?(a,b)=>a.title.localeCompare(b.title,'fr')
   :(a,b)=>b.effort-a.effort||a.id-b.id);
}
```

## Pourquoi cette solution ?

La copie évite d’écraser un tableau partagé avec un composant ou un cache de requête.

## Comment la vérifier ?

Vérifie un jeu de deux efforts égaux et l’absence de mutation des données d’entrée.

## Piège fréquent

Trier une page déjà reçue n’est pas équivalent au tri global sur toutes les pages.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/21 - Tableaux de bord et donnees/TP/TP 03 - Trier sans mutation accidentelle|Retour au TP]] · [[04 - Applications metier/21 - Tableaux de bord et donnees/00 - Parcours|Parcours du chapitre]]
