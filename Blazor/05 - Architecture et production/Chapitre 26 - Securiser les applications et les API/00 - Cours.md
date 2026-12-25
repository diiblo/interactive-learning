---
type: cours
parcours: blazor
lot: 9
chapitre: 26
tags: [blazor, cours, lot-09]
---

# Chapitre 26 — Sécuriser les applications, les API et les données

**Objectif :** distinguer interface, identité et vraie protection métier ; empêcher les accès croisés entre utilisateurs dans TimeFlow, y compris via un appel direct à un endpoint.

> Nous reprenons les notions des chapitres 21 et 22. Pas de système d'authentification réécrit à la main : on s'appuie sur Identity ou un fournisseur d'identité correctement configuré.

## 1. Comprendre les frontières de confiance

Le **navigateur** (y compris Blazor WebAssembly) est contrôlé par l'utilisateur. Un menu masqué ne constitue jamais une autorisation. Toute opération privilégiée doit être contrôlée **côté serveur**, au niveau de la route, du service ou de l'API. Valide l'identité, le rôle/permission **et** le droit d'accéder à l'enregistrement demandé.

| Menace | Mauvaise approche | Protection nécessaire |
|---|---|---|
| Appel direct à une API | Masquer le bouton Supprimer | `[Authorize]` et vérification de propriété côté serveur |
| IDOR (accès par identifiant d'autrui) | Se fier à l'ID transmis | Filtrer par `OwnerId` issu de l'identité authentifiée |
| Secret divulgué | Mettre la clé dans `wwwroot` ou le code `.Client` | Secret Manager en développement, coffre de secrets en production |
| Entrée malveillante | Construire du SQL par concaténation | Paramètres SQL / EF Core, validation des champs |
| Requête non désirée | Ignorer la protection anti-CSRF | Antiforgery adapté aux endpoints utilisant des cookies et aux formulaires |
| Fichier dangereux | Faire confiance au nom envoyé | Valider taille/contenu, nom physique généré, stockage privé |

## 2. Protéger les routes et les endpoints

Pour une page routée :

```razor
@page "/rapport-prive"
@attribute [Microsoft.AspNetCore.Authorization.Authorize]
<h1>Rapport privé</h1>
```

Pour un endpoint Minimal API dans un projet serveur authentifié :

```csharp
app.MapGet("/api/mes-temps", async (
    ClaimsPrincipal user, TimeFlowDbContext db) =>
{
    var userId = user.FindFirstValue(ClaimTypes.NameIdentifier);
    if (userId is null) return Results.Unauthorized();
    return Results.Ok(await db.TimeEntries
        .AsNoTracking()
        .Where(e => e.OwnerId == userId)
        .ToListAsync());
}).RequireAuthorization();
```

Ce code suppose que `TimeFlowDbContext` et Identity sont **déjà configurés**, ainsi que les `using` pour EF Core et `System.Security.Claims`. Ne le colle pas dans le projet `.Client`. La sécurité de l'API ne dépend pas du masquage de son lien dans Blazor.

## 3. Vérifier la propriété **dans la requête**

Une route `/entries/{id}` n'implique pas que l'utilisateur ait accès à la ressource demandée. Dans TimeFlow (lot 08), les identifiants des entrées sont des `Guid`. Le service doit utiliser l'ID de l'utilisateur courant et filtrer les données **avant** d'effectuer l'action :

```csharp
var entry = await db.TimeEntries
    .SingleOrDefaultAsync(e => e.Id == entryId && e.OwnerId == userId);
if (entry is null) return Results.NotFound();
```

Pour supprimer, modifier ou télécharger une entrée, répète le contrôle. Retourner 404 évite souvent de divulguer l'existence des enregistrements d'autres comptes. Les contrôles restent nécessaires même pour un utilisateur disposant d'un rôle plus élevé, sauf exception prévue et auditée.

## 4. Protéger la configuration

Sur **le projet serveur** en développement :

```bash
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:TimeFlow" "<connexion locale de développement>"
```

`<connexion locale de développement>` est un repère, pas une vraie chaîne. Il ne faut **jamais** publier des secrets dans Git. En production, privilégier les identités managées et un gestionnaire de secrets ; utiliser HTTPS et des réglages de cookies robustes. Une application WebAssembly ne stocke jamais de mot de passe SQL ni de clé privée.

## 5. Se défendre contre les entrées et les attaques courantes

- **Validation** : DataAnnotations / validation métier, limites de longueur, contrôles côté serveur. Les contrôles Razor sont une aide, pas une barrière de sécurité.
- **SQL** : utiliser des requêtes EF Core paramétrées et éviter toute concaténation de SQL non fiable.
- **XSS** : Razor encode le texte par défaut ; éviter d'afficher du `MarkupString` provenant d'un utilisateur sans assainissement adapté.
- **CSRF** : tenir compte des cookies d'authentification et de l'antiforgery dans les formulaires et endpoints qui modifient les données. Protéger l'action réelle, pas seulement la page.
- **Fichiers** : appliquer les limites et le stockage privé vus au chapitre 24.
- **Journaux** : ne pas enregistrer de tokens, mots de passe ou données personnelles complètes.

## 6. Construire une recette de sécurité

Utilise deux comptes de test A et B et un utilisateur non connecté. A crée une saisie ; B tente de l'ouvrir, la modifier et la supprimer par son identifiant ; l'anonyme interroge directement l'API. Dans tous ces cas, la requête doit échouer. Teste aussi les cas positifs pour éviter une application qui bloque tout.

| Cas | Résultat attendu |
|---|---|
| A lit/modifie son entrée | Autorisé |
| B lit/modifie l'entrée de A | Refus (404 ou 403 selon le contrat) |
| Anonyme appelle l'API privée | Refus (401, 403 ou redirection de connexion selon le mécanisme) |
| Un champ métier est invalide | Pas d'enregistrement |
| Un utilisateur saisit du HTML | Affichage textuel, sans exécution de script |

## Validation du chapitre

Je sais faire un mini modèle de menaces, protéger un endpoint, filtrer par propriétaire, isoler les secrets et réaliser des tests de refus et de succès.

## Ateliers progressifs

- [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/01 - Ateliers/TP 26.01 - Dessiner les frontières de confiance|TP 26.01 — Dessiner les frontières de confiance]] · [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/02 - Corriges/Correction TP 26.01 - Dessiner les frontières de confiance|Corrigé]]
- [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/01 - Ateliers/TP 26.02 - Protéger une API privée|TP 26.02 — Protéger une API privée]] · [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/02 - Corriges/Correction TP 26.02 - Protéger une API privée|Corrigé]]
- [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/01 - Ateliers/TP 26.03 - Refuser une entrée étrangère|TP 26.03 — Refuser une entrée étrangère]] · [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/02 - Corriges/Correction TP 26.03 - Refuser une entrée étrangère|Corrigé]]
- [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/01 - Ateliers/TP 26.04 - Retirer les secrets du code|TP 26.04 — Retirer les secrets du code]] · [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/02 - Corriges/Correction TP 26.04 - Retirer les secrets du code|Corrigé]]
- [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/01 - Ateliers/TP 26.05 - Valider une action sensible|TP 26.05 — Valider une action sensible]] · [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/02 - Corriges/Correction TP 26.05 - Valider une action sensible|Corrigé]]
- [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/01 - Ateliers/TP 26.06 - Exécuter une recette de sécurité|TP 26.06 — Exécuter une recette de sécurité]] · [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/02 - Corriges/Correction TP 26.06 - Exécuter une recette de sécurité|Corrigé]]

## Références et navigation

[[90 - Ressources/25 - Sources officielles - Lot 09|Sources vérifiées]] · [[01 - Tableau de bord|Suivi central]]

[[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/00 - Cours|← Précédent]] · [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/00 - Cours|Suite →]]
