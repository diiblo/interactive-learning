# TP 01 — Dessiner les frontieres des modules

**Chapitre 30 · Niveau : Compréhension · Durée indicative : 30 min**

## Situation

Le composant DashboardPage contient le code de transport, les calculs et les éléments visuels.

## Avant de commencer

- Lire [[05 - Architecture et production/30 - Architecture et livraison/01 - Cours|le cours]] et [[05 - Architecture et production/30 - Architecture et livraison/02 - Demonstration|la démonstration]].
- Travaille dans **ta propre copie** du code fourni. Note les commandes et les résultats.
- N'ouvre pas la correction avant d'avoir tenté le TP.

## Travail demandé

1. Dessine les blocs Auth, Projects, Tasks, Dashboard, API et composants partagés.
2. Trace les appels autorisés et ceux qui constituent un couplage inutile.
3. Propose un dossier `src/features/tasks`.
4. Décris deux règles d’import simples et vérifiables.

## Critères de réussite

- [ ] Responsabilités séparées par fonctionnalité.
- [ ] Aucun accès DB direct depuis React.
- [ ] Dépendances orientées vers des contrats stables.

## À vérifier

Réorganise une fonctionnalité de trois fichiers et vérifie que son comportement ne change pas.

## Corrigé

[[05 - Architecture et production/30 - Architecture et livraison/Corriges/Corrige 01 - Dessiner les frontieres des modules|Voir le corrigé du TP 01]]
