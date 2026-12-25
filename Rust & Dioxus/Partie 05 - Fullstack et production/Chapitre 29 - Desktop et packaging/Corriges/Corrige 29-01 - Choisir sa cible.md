# Corrigé 29-01 — Choisir sa cible

**Énoncé :** [[TP 29-01 - Choisir sa cible]] · **Cours :** [[29 - Applications web desktop et packaging]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : comparer les exigences d’une version web et desktop de StudyFlow.

## Proposition

| Critère | Web | Desktop |
|---|---|---|
| Livraison | hébergement | installateur |
| Fichiers | accès navigateur limité | chemin utilisateur dédié |
| Mises à jour | serveur | nouvelle version du programme |

## Vérification
- Reprendre le critère : Lister au moins trois différences concrètes entre navigateur et système local.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[29 - Index des TP]].
