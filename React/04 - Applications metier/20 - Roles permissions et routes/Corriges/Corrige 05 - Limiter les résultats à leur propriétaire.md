# Corrigé 20.05 — Limiter les résultats à leur propriétaire

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```js
const accessible = user.role==='admin'
  ? PROJECTS
  : PROJECTS.filter(project=>project.ownerId===user.id);
const total=accessible.length;
// Filtrage/recherche/pagination seulement sur accessible.
```

## Pourquoi cette solution ?

L’autorisation précède toute transformation ou export. Le client ne reçoit jamais le projet d’autrui.

## Comment la vérifier ?

Compare les réponses pour membre et admin, puis tente une recherche d’un projet admin en compte membre.

## Piège fréquent

Filtrer les projets sur le client après les avoir tous reçus constitue une fuite de données.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/20 - Roles permissions et routes/TP/TP 05 - Limiter les résultats à leur propriétaire|Retour au TP]] · [[04 - Applications metier/20 - Roles permissions et routes/00 - Parcours|Parcours du chapitre]]
