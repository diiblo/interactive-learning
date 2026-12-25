# Corrigé 30-04 — Docker et persistance

**Énoncé :** [[TP 30-04 - Docker et persistance]] · **Cours :** [[30 - Architecture, Docker, CI CD et deploiement]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : préparer un plan de conteneurisation et expliciter où vivent la base et les secrets.

## Proposition

Plan de déploiement : image contenant uniquement le serveur et les assets release, processus non-root, port configuré, `DATABASE_URL` injecté, volume monté pour SQLite, sauvegarde du volume et vérification de santé. Les commandes `dx` de production doivent suivre le template utilisé.

## Vérification
- Reprendre le critère : Base conservée après remplacement du conteneur ; aucun secret embarqué.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[30 - Index des TP]].
