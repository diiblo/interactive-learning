# TP 03 — Formaliser un contrat API et ses erreurs

**Chapitre 30 · Niveau : Application · Durée indicative : 35 min**

## Situation

La page consomme `/api/projects/:id/tasks` sans documenter les réponses d’échec.

## Avant de commencer

- Lire [[05 - Architecture et production/30 - Architecture et livraison/01 - Cours|le cours]] et [[05 - Architecture et production/30 - Architecture et livraison/02 - Demonstration|la démonstration]].
- Travaille dans **ta propre copie** du code fourni. Note les commandes et les résultats.
- N'ouvre pas la correction avant d'avoir tenté le TP.

## Travail demandé

1. Décris une réponse de succès et les champs requis.
2. Décris les erreurs 401, 403, 404 et 400.
3. Explique la validation à l’exécution des données JSON.
4. Indique les actions UI appropriées à chaque statut.

## Critères de réussite

- [ ] Réponse JSON cohérente et typée.
- [ ] Différence 401/403 comprise.
- [ ] L’API vérifie l’appartenance au projet.

## À vérifier

Écris un test API qui demande le projet d’un autre utilisateur et attend 403.

## Corrigé

[[05 - Architecture et production/30 - Architecture et livraison/Corriges/Corrige 03 - Formaliser un contrat API et ses erreurs|Voir le corrigé du TP 03]]
