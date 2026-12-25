# Corrigé 29-02 — Diagnostic Dioxus

**Énoncé :** [[TP 29-02 - Diagnostic Dioxus]] · **Cours :** [[29 - Applications web desktop et packaging]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : exécuter `dx doctor` et noter l’état de l’environnement ; documenter un problème éventuel.

## Proposition

```bash
dx --version
dx doctor
rustc --version
cargo --version
```
Documenter la sortie et l’OS ; corriger uniquement les prérequis indiqués.

## Vérification
- Reprendre le critère : Diagnostic et versions copiés ; aucune modification globale non justifiée.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[29 - Index des TP]].
