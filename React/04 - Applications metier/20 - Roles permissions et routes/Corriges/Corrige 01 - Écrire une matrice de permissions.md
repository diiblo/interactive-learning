# Corrigé 20.01 — Écrire une matrice de permissions

## Solution de référence

Le code suivant illustre la partie essentielle de la solution. Lorsque c'est un fragment, replace-le dans le fichier mentionné dans l'énoncé : les imports et types des fichiers voisins sont conservés.

```md
| Ressource | Visiteur | Membre | Admin |
|---|---|---|---|
| Accueil | oui | oui | oui |
| Dashboard | non | oui, données autorisées | oui |
| Rapport audit | non | non | oui |
| Projet d’autrui | non | non | selon responsabilité |
```

## Pourquoi cette solution ?

Une matrice relie une politique compréhensible au code. Les cas non prévus restent interdits.

## Comment la vérifier ?

Ajoute un rôle « éditeur » : quels droits sont encore ambigus ?

## Piège fréquent

Une permission projet n’est pas obligatoirement équivalente à un rôle global.

## Aller plus loin

1. Modifie les données de l'exercice ; prédis le résultat avant de lancer.
2. Reviens à une version sans le code ci-dessus et refais le TP.
3. Compare avec les fichiers complets dans `Ressources/Code/ReactLab-Lot07` lorsque le TP implique plusieurs composants.

[[04 - Applications metier/20 - Roles permissions et routes/TP/TP 01 - Écrire une matrice de permissions|Retour au TP]] · [[04 - Applications metier/20 - Roles permissions et routes/00 - Parcours|Parcours du chapitre]]
