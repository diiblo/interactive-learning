---
type: projet
parcours: blazor
lot: 10
tags: [blazor, projet, lot-10]
---


# TeamDesk — Parcours de réalisation

## Étape 1 — Socle, comptes et données

1. Créer un nouveau projet Blazor Web App `.NET 10`, interactivité Server et *Individual accounts* via Visual Studio ou `dotnet new blazor --help` puis les paramètres proposés par le SDK. Conserver les composants Identity générés.
2. Créer un dépôt Git, vérifier inscription/connexion/déconnexion et page `[Authorize]`.
3. Ajouter le provider EF Core choisi et un `TeamDeskDbContext` distinct, enregistrer `IDbContextFactory` dans `Program.cs` et créer migrations/base **de développement**.
4. Créer Alice, Bob, Claire en **comptes de test**. Ne pas utiliser de mot de passe en dur dans le code.

**Arrêt avant suite :** le site compile, les utilisateurs se connectent, et le schéma métier existe.

## Étape 2 — Projets et permissions

1. Créer un service `CreateProject` : nom validé, projet, créateur comme Responsable.
2. Ajouter `GetMyProjects` filtré par l'adhésion ; tester la liste vide de Claire.
3. Ajouter `InviteMember` réservé au Responsable ; vérifier l'utilisateur cible via Identity, puis insérer l'adhésion.
4. Tester une requête devinant un ID étranger. Un menu masqué ne suffit pas.

**Arrêt :** Alice voit son projet, Bob ne le voit qu'après ajout, Claire jamais.

## Étape 3 — Tâches, affectation et historique

1. Créer un formulaire de tâche `EditForm` avec DataAnnotations et validation serveur.
2. Développer liste paginée, filtre et tri déterministe.
3. Implémenter changement de statut et affectation en vérifiant le rôle du membre connecté.
4. Ajouter l'entrée d'historique dans la même transaction EF que la mise à jour.
5. Refuser une affectation à un non-membre.

**Arrêt :** deux utilisateurs collaborent selon les droits fixés ; aucune tâche étrangère ne fuit.

## Étape 4 — Tableau de bord

Créer quatre cartes : projets visibles, tâches à faire, tâches en cours, tâches terminées. Ajouter les cinq dernières activités accessibles. Éviter de charger toutes les tâches puis de filtrer dans Razor ; préférer des agrégats `CountAsync` côté base.

**Arrêt :** Alice, Bob et Claire obtiennent des métriques différentes et cohérentes.

## Étape 5 — Qualité et livraison

- 2 tests unitaires de règles métier (transition autorisée, nom invalide).
- 2 tests bUnit (état vide, validation / événement).
- 2 tests d'intégration ou recette API de refus d'accès croisé.
- Audit clavier, contraste et vérification de chargement des listes.
- CI : restore/build/test, logs des résultats réels ; publish Release.
- README, schéma, ADR, configuration, runbook, procédure de sauvegarde et rollback.

## Jalons de validation

| Jalon | Preuve |
|---|---|
| J1 : identité et schéma | application lancée, migration et deux comptes |
| J2 : projets protégés | résultat différencié Alice/Bob/Claire |
| J3 : tâches et activité | création, mise à jour, trace et refus |
| J4 : tableau de bord | comptes exacts par utilisateur |
| J5 : release candidate | tests, CI, publication, documentation |

**Travail sans corrigé :** n'ouvre les fichiers de référence `TeamDesk/` qu'après avoir proposé toi-même un modèle et un service.
