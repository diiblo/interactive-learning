# Corrigé 05 — Ecrire un pipeline de qualite reproductible

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

Le projet doit refuser une fusion si la compilation échoue. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

```yaml
name: quality
on: [push, pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    permissions: {contents: read}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run build
```
Pour les tests présents dans WorkBoard Pro, ajoute une étape `npm run test:api`. Les actions et versions peuvent être mises à jour en fonction de la politique de ton dépôt.

## Recette

Vérifie dans GitHub Actions l’exécution du job, ou note « non exécuté » si tu n’as pas de dépôt.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/29 - Deploiement Docker et CI CD/TP/TP 05 - Ecrire un pipeline de qualite reproductible|Revenir à l'énoncé]] · [[05 - Architecture et production/29 - Deploiement Docker et CI CD/00 - Parcours|Retour au chapitre]]
