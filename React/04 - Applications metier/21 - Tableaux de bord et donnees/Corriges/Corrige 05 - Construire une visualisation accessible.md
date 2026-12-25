# Corrigé 21.05 — Construire une visualisation accessible

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```tsx
function Progress({active,total}:{active:number;total:number}){
 const width=total===0?0:active/total*100;
 return <div>
  <p>{active} actif(s) sur {total}</p>
  <div role="img" aria-label={`${active} projets actifs sur ${total}`}>
   <div className="bar" style={{width:`${width}%`}} />
  </div>
 </div>;
}
```

## Pourquoi cette solution ?

La description textuelle transmet la même information que la visualisation.

## Comment la vérifier ?

Teste zéro projet, puis 2/4, puis 4/4.

## Piège fréquent

Ne fais pas dépendre la compréhension de la seule couleur.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/21 - Tableaux de bord et donnees/TP/TP 05 - Construire une visualisation accessible|Retour au TP]] · [[04 - Applications metier/21 - Tableaux de bord et donnees/00 - Parcours|Parcours du chapitre]]
