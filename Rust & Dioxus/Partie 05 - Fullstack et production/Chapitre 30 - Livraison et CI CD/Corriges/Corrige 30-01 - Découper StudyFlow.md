# Corrigé 30-01 — Découper StudyFlow

**Énoncé :** [[TP 30-01 - Découper StudyFlow]] · **Cours :** [[30 - Architecture, Docker, CI CD et deploiement]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : proposer une structure de modules séparant UI, domaine et accès aux données.

## Proposition

```text
src/
  domain/       # types, règles et tests
  services/     # cas d’utilisation
  repositories/ # interfaces / implémentation SQLite
  ui/           # composants Dioxus
  server/       # authentification et routes serveur
```

## Vérification
- Reprendre le critère : Les règles métier fonctionnent sans lancer Dioxus.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[30 - Index des TP]].
