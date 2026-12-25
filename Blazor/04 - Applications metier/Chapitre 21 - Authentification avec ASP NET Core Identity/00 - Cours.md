---
type: cours
parcours: blazor
partie: 4
chapitre: 21
lot: 7
tags: [blazor, cours, lot-07, identity, authentification]
---
# Chapitre 21 — Authentification avec ASP.NET Core Identity

> **Objectif :** comprendre et tester les comptes individuels, la connexion, la déconnexion, l'état connecté et les pages protégées — **sans développer à la main un système de mot de passe**.

**Prérequis :** chapitres 01 à 20, .NET 10, connaissance du modèle Blazor Web App. Utilise ici un nouveau projet de laboratoire `IdentityLab`, séparé de Product Manager.

## 1. Authentification et autorisation sont différentes

- **Authentification :** identifier l'utilisateur via ses identifiants et une session/cookie géré côté serveur.
- **Autorisation :** décider si cet utilisateur peut accéder à une page ou effectuer une action ; les rôles/politiques seront approfondis au chapitre 22.
- `AuthorizeView` adapte l'affichage, mais **ne suffit pas** à sécuriser un service ou une requête SQL.

## 2. Générer l'application avec le modèle officiel

Sur le SDK .NET 10 :

```powershell
dotnet new blazor --help
dotnet new blazor -n IdentityLab -au Individual -int Server
cd IdentityLab
dotnet restore
dotnet run
```

Le modèle CLI avec comptes individuels utilise SQLite par défaut ; l'option `-uld` cible LocalDB sous Windows. Cela n'oblige pas à modifier la base SQL Server de Product Manager. **Utilise les fichiers Identity générés par ta version du SDK** : leur organisation interne peut changer ; évite de copier un ancien `Program.cs` pris sur un tutoriel obsolète.

## 3. Découvrir les composants générés

Dans le projet, repère `Components/Account/Pages` et les pages d'inscription, de connexion, de gestion du profil. Examine `Program.cs` : configuration des services Identity, authentification, middleware et persistance. Identifie l'utilisateur applicatif et le `DbContext` Identity. Respecte les composants de connexion fournis : ils utilisent un chemin de rendu adapté aux cookies.

## 4. Observer un cycle complet de connexion

1. Crée un compte de test dans l'environnement **local**.
2. Déconnecte-toi, vérifie que les pages publiques restent visibles.
3. Connecte-toi, puis recharge entièrement le navigateur.
4. Affiche l'identité dans un composant :

```razor
<AuthorizeView>
    <Authorized Context="auth">
        <p>Connecté : @auth.User.Identity?.Name</p>
    </Authorized>
    <NotAuthorized>
        <p>Visiteur non connecté</p>
    </NotAuthorized>
</AuthorizeView>
```

Dans une application Web interactive, veille à utiliser correctement `AddCascadingAuthenticationState` et les composants de routage/authentification prévus par le modèle généré.

## 5. Protéger une page côté serveur

Dans `Components/Pages/MonEspace.razor` :

```razor
@page "/mon-espace"
@attribute [Microsoft.AspNetCore.Authorization.Authorize]
<h1>Mon espace</h1>
<p>Zone réservée aux comptes connectés.</p>
```

La navigation non authentifiée doit conduire au comportement d'accès prévu par le modèle. Teste la route **directement dans la barre d'adresse**, pas seulement en masquant le lien de menu. Sur les opérations de données, protège également la requête côté serveur par un contrôle d'autorisation (à approfondir au chapitre 22).

## 6. Sécuriser le laboratoire

Ne stocke jamais de mots de passe en clair ; ne publie pas de clés ni de chaînes de connexion secrètes dans Git. Utilise HTTPS en local et n'invente pas ton propre système de hachage. Teste qu'un utilisateur B ne voit pas par erreur les données privées de A : l'accès aux données nécessite un filtrage fiable par utilisateur côté serveur.

## 7. Contrat de sortie du chapitre

Compte créé et connecté, page réservée refusée à l'anonyme, identité affichée après connexion, déconnexion effective et secrets absents du dépôt Git. Tu ne dois pas encore bâtir la gestion des rôles : elle appartient au chapitre 22.

## Ateliers à réaliser

- [[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/01 - Ateliers/TP 21.01 - Generer IdentityLab|TP 21.01 — Generer IdentityLab]]
- [[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/01 - Ateliers/TP 21.02 - Reperer les services Identity|TP 21.02 — Reperer les services Identity]]
- [[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/01 - Ateliers/TP 21.03 - Creer et connecter un compte|TP 21.03 — Creer et connecter un compte]]
- [[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/01 - Ateliers/TP 21.04 - Afficher le contexte utilisateur|TP 21.04 — Afficher le contexte utilisateur]]
- [[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/01 - Ateliers/TP 21.05 - Proteger une route|TP 21.05 — Proteger une route]]
- [[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/01 - Ateliers/TP 21.06 - Auditer les secrets et acces|TP 21.06 — Auditer les secrets et acces]]

## Validation

- [ ] Je peux expliquer les notions sans le corrigé.
- [ ] J’ai exécuté les manipulations dans mon propre environnement et vérifié les cas limites.
- [ ] J’ai terminé les six ateliers avant de consulter leurs corrections.
- [ ] J’ai relevé mes commandes, résultats et erreurs réels (aucun test présumé réussi).

---
[[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/00 - Cours|← Précédent]] · [[04 - Applications metier/Chapitre 22 - Roles et autorisations/00 - Cours|Chapitre 22 →]] · [[01 - Tableau de bord|Tableau de bord unique]]
