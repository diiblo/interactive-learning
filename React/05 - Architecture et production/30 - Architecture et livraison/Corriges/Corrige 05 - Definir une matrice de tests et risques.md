# Corrigé 05 — Definir une matrice de tests et risques

> À consulter après ton essai. Les choix peuvent varier si tu sais les justifier et vérifier les critères.

## Démarche

Le comité veut « 100 % de couverture », mais les droits ne sont pas testés. La solution ci-dessous répond aux attentes minimales et explicite les limites de l'exemple.

## Solution expliquée

| Comportement | Test | Risque |
|---|---|---|
| Calcul de progression | unitaire | statistiques fausses |
| Saisie de titre vide | composant + API | tâche invalide |
| Membre accède au projet d’autrui | API 403 | fuite IDOR |
| Déconnexion invalide la session | API + E2E | session active |
| Actualisation tâche | E2E / WebSocket | écran périmé |
| Échec réseau | composant | erreur silencieuse |

Un test UI n’autorise aucune conclusion sur la protection du serveur. Écris explicitement « non testé » lorsqu’une zone n’est pas couverte.

## Recette

Associe pour chaque ligne une commande ou un scénario exécutable.

## À ne pas confondre

- Une preuve **locale** ne garantit pas le fonctionnement sur un hébergement distant.
- Si une dépendance ou un outil n'est pas disponible, consigne **non exécuté**, sans annoncer un succès non vérifié.
- Le contrôle des droits d'un projet reste indispensable **sur le serveur**, même si l'interface masque une option.

[[05 - Architecture et production/30 - Architecture et livraison/TP/TP 05 - Definir une matrice de tests et risques|Revenir à l'énoncé]] · [[05 - Architecture et production/30 - Architecture et livraison/00 - Parcours|Retour au chapitre]]
