# Corrigé 29-06 — Paquet vérifiable

**Énoncé :** [[TP 29-06 - Paquet vérifiable]] · **Cours :** [[29 - Applications web desktop et packaging]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : construire une archive ou un installateur sur l’OS courant et rédiger la checklist de recette.

## Proposition

```bash
dx bundle --release
# Linux : sha256sum CHEMIN_VERS_ARTEFACT
# Windows PowerShell : Get-FileHash CHEMIN_VERS_ARTEFACT -Algorithm SHA256
```
Le chemin et les formats exacts dépendent de l’OS et du projet. Tester réellement l’artefact.

## Vérification
- Reprendre le critère : Type de package pertinent, ouverture testée, checksum écrit.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[29 - Index des TP]].
