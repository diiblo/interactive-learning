# Corrigé 29-04 — Stockage applicatif

**Énoncé :** [[TP 29-04 - Stockage applicatif]] · **Cours :** [[29 - Applications web desktop et packaging]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : concevoir la politique de stockage locale de l’application desktop.

## Proposition

Plan : 1) utiliser un dossier de données utilisateur par OS ; 2) créer le dossier au premier lancement ; 3) ajouter des migrations versionnées ; 4) sauvegarder les données ; 5) vérifier les droits du dossier.

## Vérification
- Reprendre le critère : Aucun secret dans les assets ; dossier utilisateur ; stratégie de sauvegarde.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[29 - Index des TP]].
