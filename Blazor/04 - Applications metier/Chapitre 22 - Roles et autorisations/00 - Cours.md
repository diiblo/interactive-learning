---
type: cours
parcours: blazor
lot: 8
chapitre: 22
tags: [blazor, cours, lot-08]
---


# Chapitre 22 — Rôles et autorisations

**Objectif :** contrôler ce qu'un compte peut faire, et pas seulement ce qu'il peut voir. Ce chapitre poursuit le `IdentityLab` créé au chapitre 21 ; il ne crée pas de système d'authentification maison.

## 1. Authentification ≠ autorisation

- **Authentification** : répondre à « qui est connecté ? » (cookie, identité, `ClaimsPrincipal`).
- **Autorisation** : répondre à « cet utilisateur peut-il faire cette opération ? ».
- **Rôle** : groupe de permissions (ex. `Administrateur`, `Membre`).
- **Policy** : règle déclarative combinant identité, rôle ou revendication.
- **Propriété d'une donnée** : vérification `OwnerId` côté serveur, nécessaire même si l'utilisateur est connecté.

**Règle cruciale :** `AuthorizeView` masque un élément de la page, mais **ne protège pas l'opération métier**. Une URL, un endpoint ou une méthode qui lit la base doivent appliquer eux-mêmes l'autorisation.

## 2. Ajouter les rôles à Identity

Ouvre le `Program.cs` de `IdentityLab` généré par .NET 10. **Adapte la chaîne Identity existante**, avant sa configuration de stockage ; ne crée pas une deuxième configuration Identity.

```csharp
// À insérer dans le chaînage AddIdentityCore<ApplicationUser>() EXISTANT :
.AddRoles<IdentityRole>()
```

Ajoute `using Microsoft.AspNetCore.Identity;` si nécessaire. Si tu changes le schéma Identity existant, crée une migration puis applique-la sur **une base de développement**. Vérifie la présence des tables de rôles (ex. `AspNetRoles`, `AspNetUserRoles`).

Pour une policy explicite, dans `Program.cs` avant `builder.Build()` :

```csharp
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("GererTemps", p => p.RequireAuthenticatedUser())
    .AddPolicy("AdministrerTemps", p => p.RequireRole("Administrateur"));
```

Si le modèle a déjà un appel de configuration des autorisations, enrichis-le au lieu de multiplier les enregistrements. Les noms de rôles doivent rester strictement cohérents (`Administrateur` ≠ `administrateur`).

## 3. Création et attribution des rôles

La création initiale d'un rôle se fait par un code d'initialisation **limité à un environnement maîtrisé** via `RoleManager<IdentityRole>`. Une attribution de rôle se fait via `UserManager<ApplicationUser>.AddToRoleAsync` depuis une opération **réservée à un administrateur** ; ne jamais faire de tout nouvel inscrit un administrateur. Ne te fie pas à un champ `role` fourni par un formulaire public.

**Attention :** un utilisateur déjà connecté peut devoir se reconnecter pour que ses claims de rôle actualisés apparaissent dans son cookie.

## 4. Autoriser une page

Crée `Components/Pages/AdminTemps.razor` :

```razor
@page "/admin-temps"
@attribute [Microsoft.AspNetCore.Authorization.Authorize(Policy = "AdministrerTemps")]
<h1>Administration du suivi</h1>
<p>Réservé aux administrateurs.</p>
```

`[Authorize]` s'applique aux **composants routés**. Sur les composants enfants, utilise `AuthorizeView` pour l'affichage et une autorisation côté serveur pour l'action. Teste l'URL directe en utilisateur anonyme et connecté sans rôle.

## 5. Adapter l'affichage

```razor
<AuthorizeView Policy="AdministrerTemps">
    <Authorized>
        <NavLink href="/admin-temps">Administration</NavLink>
    </Authorized>
</AuthorizeView>
```

Cette navigation conditionnelle sert uniquement au confort d'utilisation. Une méthode sensible doit tout de même exiger la bonne policy et appliquer les filtres de données.

## 6. Garantir l'isolement des données

Pour TimeFlow, un membre ne doit lire que ses propres saisies. Le principe à appliquer dans le service qui charge les données :

```csharp
var mine = await db.TimeEntries
    .Where(e => e.OwnerId == userIdFromAuthenticatedPrincipal)
    .ToListAsync();
```

`userIdFromAuthenticatedPrincipal` vient du contexte authentifié **côté serveur**, jamais d'un champ `OwnerId` transmis par le navigateur. Même principe à la lecture, à la modification et à la suppression d'un élément par son ID.

## 7. Tester les refus

Prépare trois profils dans le laboratoire : anonyme, membre et administrateur. Vérifie au minimum les 6 cas du tableau :

| Action | Anonyme | Membre | Administrateur |
|---|---|---|---|
| Ouvrir `/admin-temps` | Refus | Refus | Autorisé |
| Ouvrir ses propres temps | Refus | Autorisé | Autorisé |
| Lire les temps d'un autre utilisateur | Refus | Refus | Refus par défaut |

Le dernier refus est volontaire : le rôle Administrateur ne donne pas automatiquement accès aux données personnelles. Toute délégation de consultation doit être conçue et auditée explicitement.

## Erreurs courantes

- Masquer le bouton et oublier de protéger la route ou la méthode.
- Affecter `Administrateur` lors de l'inscription.
- Accepter un `OwnerId` envoyé par le navigateur.
- Tester uniquement avec son compte administrateur.
- Ne pas réauthentifier après changement de rôle.

## Validation du chapitre

Je sais expliquer rôle et policy, protéger une route, tester un refus direct, filtrer des données par compte et prouver qu'un compte B ne lit pas les données de A.


## Ateliers progressifs

- [[04 - Applications metier/Chapitre 22 - Roles et autorisations/01 - Ateliers/TP 22.01 - Cartographier les permissions|TP 22.01 — Cartographier les permissions]] · [[04 - Applications metier/Chapitre 22 - Roles et autorisations/02 - Corriges/Correction TP 22.01 - Cartographier les permissions|Corrigé]]
- [[04 - Applications metier/Chapitre 22 - Roles et autorisations/01 - Ateliers/TP 22.02 - Ajouter les rôles à IdentityLab|TP 22.02 — Ajouter les rôles à IdentityLab]] · [[04 - Applications metier/Chapitre 22 - Roles et autorisations/02 - Corriges/Correction TP 22.02 - Ajouter les rôles à IdentityLab|Corrigé]]
- [[04 - Applications metier/Chapitre 22 - Roles et autorisations/01 - Ateliers/TP 22.03 - Définir une policy administrateur|TP 22.03 — Définir une policy administrateur]] · [[04 - Applications metier/Chapitre 22 - Roles et autorisations/02 - Corriges/Correction TP 22.03 - Définir une policy administrateur|Corrigé]]
- [[04 - Applications metier/Chapitre 22 - Roles et autorisations/01 - Ateliers/TP 22.04 - Afficher les actions autorisées|TP 22.04 — Afficher les actions autorisées]] · [[04 - Applications metier/Chapitre 22 - Roles et autorisations/02 - Corriges/Correction TP 22.04 - Afficher les actions autorisées|Corrigé]]
- [[04 - Applications metier/Chapitre 22 - Roles et autorisations/01 - Ateliers/TP 22.05 - Isoler les données par utilisateur|TP 22.05 — Isoler les données par utilisateur]] · [[04 - Applications metier/Chapitre 22 - Roles et autorisations/02 - Corriges/Correction TP 22.05 - Isoler les données par utilisateur|Corrigé]]
- [[04 - Applications metier/Chapitre 22 - Roles et autorisations/01 - Ateliers/TP 22.06 - Tester les changements de rôle|TP 22.06 — Tester les changements de rôle]] · [[04 - Applications metier/Chapitre 22 - Roles et autorisations/02 - Corriges/Correction TP 22.06 - Tester les changements de rôle|Corrigé]]

## Références et navigation

[[90 - Ressources/22 - Sources officielles - Lot 08.md|Documentation Microsoft (lot 08)]] · [[01 - Tableau de bord|Suivi unique]]

[[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/00 - Cours|← Chapitre précédent]] · [[04 - Applications metier/Chapitre 23 - Gestion des erreurs et journalisation/00 - Cours|Suite →]]
