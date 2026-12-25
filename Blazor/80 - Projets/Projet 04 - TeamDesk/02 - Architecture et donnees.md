---
type: projet
parcours: blazor
lot: 10
tags: [blazor, projet, lot-10]
---


# TeamDesk — Architecture et données

## Choix de départ

Créer une **Blazor Web App Interactive Server** avec authentification *Individual accounts* issue du modèle .NET 10. Garder Identity et ses flux de sécurité générés ; ne réécris pas la connexion. Pour le métier, utiliser `TeamDeskDbContext` avec `IDbContextFactory<TeamDeskDbContext>` ; un contexte court par opération. Le modèle Identity peut conserver son propre `ApplicationDbContext`. Une base métier distincte simplifie le laboratoire, mais en production les sauvegardes et les migrations doivent prendre les deux en compte.

```text
Navigateur
  └── Pages Razor (Authorize, EditForm, dashboard)
        └── ProjectAccessService (contrôle identité et adhésion)
              └── IDbContextFactory<TeamDeskDbContext>
                    └── EF Core → base métier
        └── Identity (comptes, cookies et connexion)
```

## Modèle relationnel

- `TeamProject` : `Id Guid PK`, `Name`, `Description`, `CreatedByUserId`, `CreatedUtc`.
- `ProjectMembership` : `ProjectId Guid`, `UserId string`, `Role ProjectRole` ; clé composite `(ProjectId, UserId)`.
- `WorkItem` : `Id Guid PK`, `ProjectId Guid FK`, `Title`, `Description`, `Status WorkStatus`, `AssignedToUserId string?`, `CreatedUtc`.
- `ActivityEvent` : `Id Guid PK`, `ProjectId Guid`, `ActorUserId`, `Action`, `Details`, `CreatedUtc`.

**Cardinalités :** un projet possède plusieurs membres et tâches ; une tâche est affectée à 0 ou 1 utilisateur ; une activité appartient à un projet. Les identifiants utilisateur référencent les comptes Identity **par valeur** lorsque la base métier est distincte : pas de FK SQL inter-base automatique.

## Confidentialité et autorisations

Toute méthode de service prend l'identité **issue du contexte authentifié côté serveur**. En lecture, la requête contient un `Where` sur les adhésions : elle ne rapatrie jamais les projets étrangers. En écriture : vérifier que l'auteur est membre et dispose du rôle requis **avant** de charger/modifier l'objet ; vérifier que le destinataire affecté appartient au même projet. Pour un identifiant inexistant ou étranger, une réponse 404 peut empêcher une fuite d'existence.

## Protocole des opérations

1. Lire `NameIdentifier` de la session authentifiée.
2. Vérifier l'adhésion du projet et le rôle si écriture.
3. Valider les données (taille, transition d'état, utilisateur affecté).
4. Démarrer l'opération EF, modifier l'entité et ajouter une activité associée.
5. Sauver atomiquement sur le **même DbContext** ; journaliser une erreur sans exposer les données sensibles.
6. Retourner un DTO vers la page Razor, jamais une entité EF mutable inutile.

## SQLite ou SQL Server ?

**SQLite** est pratique pour les essais locaux avec la base métier générée dans un fichier. **SQL Server** est cohérent avec le chapitre 17 et plus réaliste dans l'environnement Windows de l'utilisateur. Choisir **un seul provider par environnement**, créer des migrations correspondantes et ne pas recopier une chaîne locale dans Git. Les sources `TeamDesk/` montrent SQLite comme exemple de laboratoire ; pour SQL Server, adapter le provider, la chaîne et les migrations.

[[80 - Projets/Projet 04 - TeamDesk/03 - Parcours de realisation|Étapes]] · [[80 - Projets/Projet 04 - TeamDesk/04 - Corrige et choix techniques|Corrigé]]
