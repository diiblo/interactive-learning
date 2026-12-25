---
type: recette
parcours: blazor
projet: 3
lot: 8
---
# Projet 03 — Recette TimeFlow

## Préparation

Créer `Alice` et `Bob` dans la base Identity de développement. Créer 2 projets `A-Dev`, `B-Test` pour Alice, 1 projet `B-Dev` pour Bob. Aucun droit admin n'est attribué lors de l'inscription.

| Cas | Manipulation | Résultat attendu | Statut |
|---|---|---|---|
| P03-01 | Ouvrir /timeflow sans connexion | Redirection / refus | À tester |
| P03-02 | Alice crée A-Dev et B-Test | Projets enregistrés uniquement pour Alice | À tester |
| P03-03 | Alice saisit 45 + 30 minutes sur A-Dev | Total 75 minutes, deux lignes | À tester |
| P03-04 | Alice saisit 60 minutes sur B-Test | Total global 135 minutes | À tester |
| P03-05 | Bob consulte sa liste | Aucun projet d'Alice visible | À tester |
| P03-06 | Bob soumet l'ID de A-Dev | Refus sans insertion | À tester |
| P03-07 | Alice soumet durée 0 ou 1441 | Refus sans insertion | À tester |
| P03-08 | Alice supprime sa saisie de 30 min après confirmation | A-Dev = 45 min, total = 105 min | À tester |
| P03-09 | Membre ouvre /admin-temps par URL | Refus | À tester |
| P03-10 | Admin ouvre /admin-temps | Autorisé après réauthentification | À tester |
| P03-11 | Erreur SQL locale provoquée | Message neutre + journal serveur | À tester |
| P03-12 | Fichier .txt de 2 Mio | Refus | À tester |

Les durées attendues supposent un jeu initialement vide. L'exemple `TimeFlow.razor` propose les opérations essentielles, la confirmation et les totaux de la semaine courante ; **l'historique filtré par une période choisie et les fichiers liés aux comptes sont des travaux à implémenter**.

## Preuves

Captures expurgées, logs sans données sensibles, migration appliquée, résultat des commandes `dotnet build` et `dotnet test` si tests écrits. Ne coche les cas qu'après exécution effective.

[[80 - Projets/Projet 03 - TimeFlow/00 - Présentation|Présentation]] · [[80 - Projets/Projet 03 - TimeFlow/02 - Corrigé et architecture|Corrigé]] · [[01 - Tableau de bord|Suivi]]
