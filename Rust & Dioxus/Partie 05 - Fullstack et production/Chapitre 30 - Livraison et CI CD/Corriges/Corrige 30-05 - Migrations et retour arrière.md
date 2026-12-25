# Corrigé 30-05 — Migrations et retour arrière

**Énoncé :** [[TP 30-05 - Migrations et retour arrière]] · **Cours :** [[30 - Architecture, Docker, CI CD et deploiement]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : définir une migration ajoutant une colonne `priorite` et une procédure de repli.

## Proposition

```sql
ALTER TABLE taches ADD COLUMN priorite INTEGER NOT NULL DEFAULT 0;
```
Avant migration : sauvegarde de la base ; test sur copie ; validation du schéma ; rollback applicatif et restauration si migration non réversible.

## Vérification
- Reprendre le critère : Anciennes tâches conservées et restauration vérifiée.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[30 - Index des TP]].
