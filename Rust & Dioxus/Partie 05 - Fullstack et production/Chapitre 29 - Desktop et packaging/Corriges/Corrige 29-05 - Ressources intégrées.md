# Corrigé 29-05 — Ressources intégrées

**Énoncé :** [[TP 29-05 - Ressources intégrées]] · **Cours :** [[29 - Applications web desktop et packaging]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : créer une feuille CSS et une image d’interface ; vérifier leur inclusion au packaging.

## Proposition

Dans le projet Dioxus 0.7, utiliser le mécanisme d’assets du template (`asset!` ou déclaration de bundle) ; valider en web et desktop.
Checklist : [ ] CSS chargé [ ] image affichée [ ] chemins relatifs [ ] mode release vérifié.

## Vérification
- Reprendre le critère : Aucun chemin absolu local et présence des ressources en production.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[29 - Index des TP]].
