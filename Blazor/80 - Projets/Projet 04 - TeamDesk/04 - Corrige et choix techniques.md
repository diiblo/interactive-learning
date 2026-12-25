---
type: projet
parcours: blazor
lot: 10
tags: [blazor, projet, lot-10]
---


# TeamDesk — Corrigé raisonné et architecture de référence

**À consulter après un premier essai.** Cette référence fournit les décisions et extraits métier importants ; ce n'est pas une application prête à lancer sans le modèle Identity, l'intégration Razor, les migrations et la configuration des secrets.

## Démarrage conseillé

1. Génère la Blazor Web App avec Identity en laissant intact le mécanisme de compte utilisateur.
2. Ajoute un `TeamDeskDbContext` pour la base métier : `TeamProject`, `ProjectMembership`, `WorkItem`, `ActivityEvent`.
3. Injecte une **factory EF Core** et un `ProjectAccessService` par portée ; configure SQLite local de test ou SQL Server selon ton environnement.
4. Dans chaque méthode, dérive l'identifiant utilisateur d'un `ClaimsPrincipal` authentifié fourni par **le serveur**, pas d'un champ modifiable envoyé du navigateur.
5. Vérifie l'adhésion **dans la requête** ; ajoute une autorisation d'écriture selon le rôle de projet.

Les fichiers `.cs` du dossier `90 - Ressources/Fichiers-exemples/Lot-10/TeamDesk/` proposent une base pour le domaine et le service. Adapte namespaces, provider, migrations et pages au nom de ton projet.

## Exemple de requête sécurisée

```csharp
var userId = user.FindFirstValue(ClaimTypes.NameIdentifier)
    ?? throw new UnauthorizedAccessException();
await using var db = await factory.CreateDbContextAsync(ct);
var query = db.WorkItems.AsNoTracking()
    .Where(t => db.Memberships.Any(m =>
        m.ProjectId == t.ProjectId && m.UserId == userId));
```

On **filtre avant** `ToListAsync()` ; ainsi même une demande avec l'identifiant d'un projet inconnu ne donne pas accès à ses tâches. Pour créer ou modifier, ajoute la condition sur `m.Role` (`Responsable` ou `Contributeur`). La protection `[Authorize]` d'une page est **nécessaire mais insuffisante**.

## Exemple de validation d'écriture

Une tâche doit posséder un titre de 3 à 160 caractères ; une affectation exige que l'utilisateur cible figure dans `ProjectMembership`. Ajoute `ActivityEvent` au même contexte avant `SaveChangesAsync`. Si une tâche ne peut être trouvée dans les projets autorisés, refuse au lieu de retourner une entité.

## Compteurs sécurisés

```csharp
var total = await db.WorkItems.AsNoTracking()
    .Where(t => db.Memberships.Any(m =>
        m.ProjectId == t.ProjectId && m.UserId == userId))
    .CountAsync(ct);
```

Étendre le `Where` avec chaque état. Ne fais pas `db.WorkItems.ToListAsync()` puis `Where` dans Razor : les autres projets auraient déjà été chargés dans le circuit.

## Politique de rôles

Le rôle **Responsable du projet** n'est pas un rôle Identity global. La table `ProjectMembership` porte le rôle propre à chaque projet. Une action « Devenir administrateur » ne doit jamais accepter un `Role` client sans vérification serveur du Responsable existant. Éviter un compte administrateur de démonstration avec mot de passe publié.

## Points à améliorer après V1

- Concurrence d'édition : jeton de version et détection de conflit adaptée au provider.
- Tests d'intégration sur base éphémère, y compris les refus et transitions métier.
- Pagination par clés si volume important ; index SQL selon mesures.
- Sauvegarde et restauration des bases et des clés Data Protection.

## Échecs classiques

| Erreur | Correction |
|---|---|
| `DbContext` partagé entre plusieurs clics | Factory, contexte créé par opération |
| Masquer une page au lieu de sécuriser le service | Contrôles serveur + tests inter-comptes |
| Compteur calculé sur tous les projets | Agrégat EF avec filtre d'adhésion |
| Retirer le dernier responsable | Interdire sans transfert |
| Connexion SQL dans `wwwroot` | Configuration secrète côté serveur |

[[80 - Projets/Projet 04 - TeamDesk/05 - Recette et evaluation|Recette]]
