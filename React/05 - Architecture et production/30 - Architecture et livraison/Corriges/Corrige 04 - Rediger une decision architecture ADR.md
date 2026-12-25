# Corrigé 04 — Rediger une decision architecture ADR

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

Plusieurs écrans consultent les tâches ; il faut choisir une stratégie de cache. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

# ADR-002 — Données distantes

- **Contexte :** plusieurs pages affichent les mêmes tâches.
- **Décision :** TanStack Query pour le cache des réponses API.
- **Alternatives :** Context + `fetch` manuel, Redux.
- **Raison :** requêtes, états chargement/erreur, invalidations explicites.
- **Conséquences :** après `POST/PATCH`, invalider `['tasks', projectId]` ; vider le cache à la déconnexion.
- **Sécurité :** la clé de cache ne remplace jamais le contrôle des accès backend.

## Recette

Demande à un relecteur d’identifier une conséquence non documentée.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/30 - Architecture et livraison/TP/TP 04 - Rediger une decision architecture ADR|Revenir à l'énoncé]] · [[05 - Architecture et production/30 - Architecture et livraison/00 - Parcours|Retour au chapitre]]
