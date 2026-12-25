# Corrigé 03 — Formaliser un contrat API et ses erreurs

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

La page consomme `/api/projects/:id/tasks` sans documenter les réponses d’échec. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

```http
GET /api/projects/3/tasks
200 OK
{"items":[{"id":"...","title":"Préparer la démo","done":false}]}

401 : session manquante (proposer connexion)
403 : session valide sans permission (message accès refusé)
404 : projet ou tâche introuvable (page introuvable)
400 : format invalide (expliquer les champs)
```
Le type TypeScript ne suffit pas : une validation Zod ou manuelle vérifie les données **inconnues** reçues du réseau.

## Recette

Écris un test API qui demande le projet d’un autre utilisateur et attend 403.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/30 - Architecture et livraison/TP/TP 03 - Formaliser un contrat API et ses erreurs|Revenir à l'énoncé]] · [[05 - Architecture et production/30 - Architecture et livraison/00 - Parcours|Retour au chapitre]]
