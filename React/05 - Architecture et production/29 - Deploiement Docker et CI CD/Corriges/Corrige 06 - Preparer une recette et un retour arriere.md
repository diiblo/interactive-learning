# Corrigé 06 — Preparer une recette et un retour arriere

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

Une mise en production provoque des erreurs sur le tableau de bord. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

Exemple de fiche :

- Version cible `workboard:v1.1.0`, version stable `workboard:v1.0.0`.
- Tests de fumée : `/`, connexion, projets autorisés, création de tâche, logout.
- Seuil : échec d’authentification ou augmentation des réponses 5xx → rollback.
- Action : redéployer l’image stable `workboard:v1.0.0` ; confirmer les cinq tests et consulter les journaux.
- Base : sauvegarder et documenter les migrations **avant** déploiement ; ne pas inventer un retour arrière de schéma automatique.

Le serveur pédagogique conserve les données en mémoire : il ne représente pas un stockage production.

## Recette

Demande à une autre personne de suivre ta fiche sans explication orale.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/29 - Deploiement Docker et CI CD/TP/TP 06 - Preparer une recette et un retour arriere|Revenir à l'énoncé]] · [[05 - Architecture et production/29 - Deploiement Docker et CI CD/00 - Parcours|Retour au chapitre]]
