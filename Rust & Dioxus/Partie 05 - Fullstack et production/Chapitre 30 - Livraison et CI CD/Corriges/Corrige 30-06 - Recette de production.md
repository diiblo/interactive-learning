# Corrigé 30-06 — Recette de production

**Énoncé :** [[TP 30-06 - Recette de production]] · **Cours :** [[30 - Architecture, Docker, CI CD et deploiement]]

> [!info] Solution de référence
> Une solution possible, à adapter à l'environnement. Les commandes et pseudo-codes explicitement signalés ne constituent pas une preuve d'exécution.

## Approche
Partir du comportement observable : rédiger une checklist de livraison complète incluant sécurité, tests et surveillance.

## Proposition

- [ ] Tests unitaires ; [ ] intégration ; [ ] E2E ; [ ] lint/format
- [ ] HTTPS ; [ ] session ; [ ] droits d’accès ; [ ] secrets hors Git
- [ ] migration ; [ ] sauvegarde/restauration ; [ ] santé serveur ; [ ] logs
- [ ] artefact validé ; [ ] procédure de rollback ; [ ] responsable incident.

## Vérification
- Reprendre le critère : Au moins douze vérifications et un plan de rollback daté.
- Chercher un contre-exemple et expliquer pourquoi il passe ou échoue.
- Ne pas annoncer « validé » tant que le test n'a pas été exécuté sur ta machine.

## Pour aller plus loin
Modifier une contrainte et écrire un test qui la vérifie, puis comparer avant/après.

**Retour :** [[30 - Index des TP]].
