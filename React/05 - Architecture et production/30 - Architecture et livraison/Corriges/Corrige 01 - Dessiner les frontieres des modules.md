# Corrigé 01 — Dessiner les frontieres des modules

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

Le composant DashboardPage contient le code de transport, les calculs et les éléments visuels. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

```text
Pages (React) -> services applicatifs -> client HTTP -> API protégée -> données
                 |
                 +-> fonctions pures et validation

Auth -> fournit l’identité, mais ne remplace pas l’autorisation API
Dashboard -> consomme des statistiques autorisées, sans relire une DB
Tasks -> ne dépend pas du JSX de Dashboard
```
Règles : un composant de `features/tasks` ne doit pas importer `DashboardPage`; les accès `fetch` sont centralisés dans `shared/api` ou un service de feature.

## Recette

Réorganise une fonctionnalité de trois fichiers et vérifie que son comportement ne change pas.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/30 - Architecture et livraison/TP/TP 01 - Dessiner les frontieres des modules|Revenir à l'énoncé]] · [[05 - Architecture et production/30 - Architecture et livraison/00 - Parcours|Retour au chapitre]]
