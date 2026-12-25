---
type: projet
parcours: blazor
projet: 3
lot: 8
tags: [blazor, projet, lot-08]
---
# Projet 03 — TimeFlow

**Objectif :** développer un outil de suivi du temps de travail individuel, avec authentification, projets, saisies horaires, statistiques et règles d'accès. Ce projet consolide les chapitres 19 à 24.

## Contexte

Une petite équipe souhaite saisir ses heures par projet. Chaque membre ne doit voir que ses projets et temps. Un administrateur peut consulter une page d'administration technique, **sans recevoir automatiquement accès aux données privées d'autrui**.

## Exigences fonctionnelles

1. Connexion et déconnexion avec ASP.NET Core Identity (modèle .NET 10 généré).
2. Créer et lister **ses** projets (nom requis, 100 caractères maximum).
3. Ajouter une saisie : date, projet, durée entre 1 et 1440 minutes, note 300 caractères maximum.
4. Lister et supprimer **ses** saisies ; une confirmation de suppression est demandée dans ta version finale.
5. Calculer le total des minutes par projet et sur la période sélectionnée ; une vue hebdomadaire est attendue.
6. Refuser tout accès ou modification d'un projet appartenant à un autre compte.
7. Ajouter la page `/admin-temps` protégée par policy sans exposer les temps privés.
8. Présenter des erreurs sans stack traces et conserver des logs serveur non sensibles.
9. Pouvoir joindre une petite note `.txt` facultative de façon privée (extension avancée du chapitre 24) ; ne jamais servir un fichier sans contrôle du propriétaire.

## Données et sécurité

- Identifiant de compte issu de l'identité authentifiée côté serveur.
- Projets et temps en base SQL ou SQLite de développement (solution fournie : SQLite séparé de la base Identity).
- `OwnerId` contrôlé pour lecture/écriture/suppression, jamais choisi dans l'interface.
- La notion de rôle admin ne remplace pas les contrôles `OwnerId`.

## Livrables et recette

Un dépôt Git de l'application, migration de base, 2 comptes de test, captures du tableau de bord et preuves de refus d'accès. Les scénarios détaillés : [[80 - Projets/Projet 03 - TimeFlow/01 - Cahier de recette|cahier de recette]].

**Règle d’apprentissage :** réalise d'abord une version fonctionnelle, puis compare avec [[80 - Projets/Projet 03 - TimeFlow/02 - Corrigé et architecture|le corrigé]].

[[80 - Projets/Projet 03 - TimeFlow/03 - Auto-évaluation|Évaluation]] · [[01 - Tableau de bord|Suivi central]]
