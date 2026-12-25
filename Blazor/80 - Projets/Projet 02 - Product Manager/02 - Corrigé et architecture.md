---
type: corrige-projet
projet: 2
tags: [blazor, projet, corrige]
---
# Projet 02 — Corrigé de référence

> À ouvrir après avoir essayé l’énoncé. **Solution de référence non compilée dans cette archive** : l’environnement .NET/SQL Server n’est pas fourni ici. Aucun résultat SQL n’est inventé.

## Architecture

```text
Pages/Produits.razor  (UI interactive)
       ↓ IProductStore
Services/EfProductStore.cs  (règles et opérations)
       ↓ IDbContextFactory<ProductDbContext>
Data/ProductDbContext.cs  (EF Core, modèle)
       ↓ SQL Server local
Tables dbo.Categories et dbo.Produits
```

L’application intègre un DTO de formulaire annoté, un DTO de liste, un accès asynchrone par opération et une confirmation en deux étapes. Elle privilégie les composants Blazor natifs pour rendre le fonctionnement visible. **Amélioration facultative :** remplacer le tableau HTML par `RadzenDataGrid` grâce au chapitre 14.

## Mise en place

1. Reprends le projet `.NET 10` du parcours avec `--interactivity Server`, ou crée un projet de démonstration : `dotnet new blazor -n BlazorLab -f net10.0 --interactivity Server`.
2. Ajoute les packages `Microsoft.EntityFrameworkCore.SqlServer` et `Microsoft.EntityFrameworkCore.Design` de la branche 10.x.
3. Copie les fichiers depuis `90 - Ressources/Fichiers-exemples/Lot-06/ProductManager/` dans **les chemins indiqués** par son README.
4. Fusionne les enregistrements du fichier `Program-ajouts.txt` et la configuration de `appsettings.Development.exemple.json` (jamais de mot de passe réel dans Git).
5. Installe `dotnet-ef` 10.x et lance la migration `InitialProductManager`, puis `dotnet ef database update`.
6. Lance BlazorLab, ouvre `/produits`, et suis le cahier de recette.

## Choix expliqués

**Pourquoi une fabrique ?** Les circuits interactifs Blazor peuvent garder des services `Scoped` plus longtemps qu’une requête ; le `DbContext` n’est pas thread-safe. Le service crée donc un contexte court pour chaque opération.

**Pourquoi la validation côté service ?** `EditForm` fournit une aide à l’utilisateur, mais les invariants (prix, stock, catégorie) doivent rester vrais quel que soit l’appelant du service.

**Pourquoi une vraie migration ?** `EnsureCreated` contourne le système de migration et devient vite problématique ; ici les évolutions sont versionnées et inspectables.

**Pourquoi aucune API HTTP entre la page et SQL ?** Le serveur Blazor accède directement au service `IProductStore`. Le chapitre 16 a enseigné HTTP via une API **externe**, sans aller-retour inutile vers sa propre application.

**Limite assumée :** ce CRUD d'apprentissage ne gère pas encore les conflits d'édition simultanés, l'authentification, la pagination SQL ou la gestion avancée des journaux. Ces points seront approfondis dans les lots ultérieurs.

[[80 - Projets/Projet 02 - Product Manager/01 - Cahier de recette|Recette]] · [[80 - Projets/Projet 02 - Product Manager/00 - Présentation|Énoncé]]
