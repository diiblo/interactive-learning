---
type: recette
lot: 8
tags: [blazor, tests, lot-08]
---
# Recette — Lot 08 et TimeFlow

> Tous les tests sont **à exécuter localement**. Ne les coche pas sans résultat réel.

| ID | Scénario | Résultat attendu | Statut |
|---|---|---|---|
| R22-01 | Anonyme ouvre /admin-temps | Accès refusé | À tester |
| R22-02 | Membre ouvre /admin-temps | Accès refusé | À tester |
| R22-03 | Administrateur ouvre /admin-temps | Autorisé | À tester |
| R22-04 | Utilisateur B tente lire/éditer la saisie de A | Refus, sans fuite | À tester |
| R23-01 | Durée négative | Message validation, aucune écriture | À tester |
| R23-02 | Base locale indisponible | Message neutre et log côté serveur | À tester |
| R23-03 | Annulation | État distinct de panne | À tester |
| R23-04 | Incident composant | Message `ErrorBoundary` et log | À tester |
| R24-01 | Fichier texte sous la limite | Enregistré hors `wwwroot` | À tester |
| R24-02 | Fichier trop grand | Refus via `OpenReadStream` | À tester |
| R24-03 | Nom de fichier suspect | Nom physique aléatoire | À tester |
| R24-04 | Focus via module JS | Fonctionnel après le rendu | À tester |
| P03-01 | Deux comptes avec projets distincts | Aucun croisement de données | À tester |
| P03-02 | Ajout de temps sur projet propriétaire | Totaux cohérents | À tester |
| P03-03 | Ajout sur projet étranger | Refus sans écriture | À tester |

Pour chaque scénario, conserver date, identifiant Git, compte de test, capture ou log expurgé, résultat observé.

[[80 - Projets/Projet 03 - TimeFlow/01 - Cahier de recette|Recette du Projet 03]] · [[01 - Tableau de bord|Suivi]]
