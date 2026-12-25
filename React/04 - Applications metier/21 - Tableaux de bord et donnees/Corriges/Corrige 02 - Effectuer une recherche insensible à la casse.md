# Corrigé 21.02 — Effectuer une recherche insensible à la casse

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```ts
function searchProjects<T extends {title:string}>(rows:T[],search:string):T[]{
 const term=search.trim().toLocaleLowerCase('fr');
 return rows.filter(row=>row.title.toLocaleLowerCase('fr').includes(term));
}
```

## Pourquoi cette solution ?

Une recherche vide doit restituer toutes les lignes reçues, sans les modifier.

## Comment la vérifier ?

Teste « PORTFOLIO », «  portfolio  » et une recherche absente.

## Piège fréquent

Le filtrage ne doit jamais être fait sur des données non autorisées.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/21 - Tableaux de bord et donnees/TP/TP 02 - Effectuer une recherche insensible à la casse|Retour au TP]] · [[04 - Applications metier/21 - Tableaux de bord et donnees/00 - Parcours|Parcours du chapitre]]
