# Corrigé 29-03 — Deux modes d’exécution

**Énoncé :** [[TP 29-03 - Deux modes d’exécution]] · **Cours :** [[29 - Applications web desktop et packaging]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : lancer une application Dioxus exemple en web puis desktop ; comparer les comportements.

## Proposition

```bash
dx serve --web
# arrêter ce processus puis :
dx serve --desktop
```
Consigner : écran initial, navigation, accès au réseau, logs et éventuelles erreurs de plateforme.

## Vérification
- Reprendre le critère : Les deux modes sont lancés ou les limites sont documentées.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[29 - Index des TP]].
