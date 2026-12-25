---
type: cours
parcours: blazor
partie: 3
chapitre: 17
lot: 6
tags: [blazor, cours, lot-06]
---
# Chapitre 17 — Modéliser, configurer et interroger SQL Server avec EF Core

> **Objectif :** Modéliser, configurer et interroger SQL Server avec EF Core. Prérequis : chapitres 01 à 16, projet `BlazorLab` en mode Interactive Server ; SDK .NET 10 LTS.

**Contrat pédagogique :** les exemples sont à intégrer dans le projet de formation ; seuls les ateliers effectués sont à cocher. Les snippets ne sont pas prétendus testés sur ta machine.

## 1. De la mémoire à la persistance

Au chapitre 15, le dépôt gardait une liste **dans la mémoire du circuit** : les modifications pouvaient disparaître. Avec SQL Server, les données vivent dans une base distincte et sont retrouvées après redémarrage. **EF Core** transforme les classes C# et leurs relations en lectures, insertions, mises à jour et suppressions SQL. Cela ne remplace ni les règles métier ni les validations.

> Les noms du laboratoire (`ProductDbContext` et `ProductDb`) sont identiques à ceux du Projet 02 ; réutilise ces fichiers, ne crée pas deux contextes concurrents dans le même projet.

> Laboratoire : SQL Server LocalDB sur Windows. Si tu utilises SQL Server Express, Developer ou une instance Docker, adapte la chaîne de connexion. **N'utilise pas une base de production** pour les exercices.

## 2. Installer les composants

Dans le dossier du projet Blazor `BlazorLab` :

```powershell
dotnet add package Microsoft.EntityFrameworkCore.SqlServer --version 10.*
dotnet add package Microsoft.EntityFrameworkCore.Design --version 10.*
dotnet tool install --global dotnet-ef --version 10.*
dotnet restore
dotnet ef --version
```

Si l'outil existe déjà, utilise `dotnet tool update --global dotnet-ef --version 10.*` (versions compatibles avec les packages EF Core 10). Les versions mineures exactes peuvent changer ; préfère les versions stables de la même branche majeure, et évite les previews.

## 3. Construire un modèle : catégorie et produit

```csharp
// Models/Categorie.cs
public sealed class Categorie
{
    public int Id { get; set; }
    public required string Nom { get; set; }
    public List<Produit> Produits { get; set; } = [];
}
// Models/Produit.cs
public sealed class Produit
{
    public int Id { get; set; }
    public required string Nom { get; set; }
    public decimal Prix { get; set; }
    public int Stock { get; set; }
    public int CategorieId { get; set; }
    public Categorie? Categorie { get; set; }
}
```

La clé primaire `Id` d'un entier peut être générée par SQL Server. `CategorieId` est une **clé étrangère**, qui référence la catégorie d'un produit. `Categorie` est une propriété de navigation, non une colonne texte supplémentaire. **Attention à `decimal` pour les prix**, pas `float`.

## 4. Déclarer le DbContext et les contraintes

```csharp
using Microsoft.EntityFrameworkCore;
public sealed class ProductDbContext(DbContextOptions<ProductDbContext> options)
    : DbContext(options)
{
    public DbSet<Produit> Produits => Set<Produit>();
    public DbSet<Categorie> Categories => Set<Categorie>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Produit>(e =>
        {
            e.Property(p => p.Nom).HasMaxLength(100).IsRequired();
            e.Property(p => p.Prix).HasPrecision(18, 2);
            e.HasOne(p => p.Categorie).WithMany(c => c.Produits)
                .HasForeignKey(p => p.CategorieId)
                .OnDelete(DeleteBehavior.Restrict);
        });
        modelBuilder.Entity<Categorie>(e =>
        {
            e.Property(c => c.Nom).HasMaxLength(80).IsRequired();
            e.HasData(new Categorie { Id = 1, Nom = "Logiciel" },
                      new Categorie { Id = 2, Nom = "Matériel" });
        });
    }
}
```

Dans cet exemple pédagogique, le modèle est simple. Les champs et indexes doivent être adaptés au cahier des charges d'une vraie application.

## 5. Configurer SQL Server et la durée de vie du contexte

Dans `appsettings.Development.json` (exemple **sans mot de passe**, réservé à LocalDB) :

```json
{
  "ConnectionStrings": {
    "ProductDb": "Server=(localdb)\\MSSQLLocalDB;Database=BlazorProductManagerDev;Trusted_Connection=True;TrustServerCertificate=True"
  }
}
```

Dans `Program.cs` :

```csharp
using Microsoft.EntityFrameworkCore;
builder.Services.AddDbContextFactory<ProductDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("ProductDb")));
```

Une Blazor Web App interactive côté serveur peut réutiliser un service `Scoped` pour un **circuit** qui dure longtemps. Or, `DbContext` n'est pas thread-safe. La **fabrique** (`IDbContextFactory<T>`) permet de créer un contexte **court par opération**, puis de le libérer. Cela suit la recommandation Microsoft pour l'accès EF Core depuis Blazor côté serveur.

## 6. Première lecture sans modifier les données

```csharp
using Microsoft.EntityFrameworkCore;
public sealed class ProduitLecture(IDbContextFactory<ProductDbContext> factory)
{
    public async Task<List<Produit>> ListerAsync()
    {
        await using var db = await factory.CreateDbContextAsync();
        return await db.Produits.AsNoTracking().OrderBy(p => p.Nom).ToListAsync();
    }
}
```

`AsNoTracking()` est utile pour une lecture dont on ne souhaite pas enregistrer les modifications. Dans une application métier, renvoie idéalement des DTOs pour ne pas exposer les entités EF directement à la présentation.

## 7. Vérifications indispensables

- SQL Server doit être lancé et accessible ; LocalDB est spécifique à Windows.
- Les tables n'existent pas tant qu'une **migration** n'est pas appliquée (chapitre 18).
- Une chaîne de connexion contenant un mot de passe ne doit pas être versionnée : utilise `dotnet user-secrets` en développement, une configuration secrète côté serveur en production.
- Les opérations EF sont asynchrones et le contexte est libéré après chaque opération.
- `CategorieId` inexistant entraîne une erreur de contrainte ; l'interface devra valider le choix.

## Ateliers à réaliser

- [[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/01 - Ateliers/TP 17.01 - Installer EF Core 10|TP 17.01 — Installer EF Core 10]]
- [[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/01 - Ateliers/TP 17.02 - Créer les entités produit et catégorie|TP 17.02 — Créer les entités produit et catégorie]]
- [[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/01 - Ateliers/TP 17.03 - Configurer le contexte et la précision|TP 17.03 — Configurer le contexte et la précision]]
- [[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/01 - Ateliers/TP 17.04 - Configurer LocalDB sans divulguer de secrets|TP 17.04 — Configurer LocalDB sans divulguer de secrets]]
- [[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/01 - Ateliers/TP 17.05 - Lire sans suivi|TP 17.05 — Lire sans suivi]]
- [[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/01 - Ateliers/TP 17.06 - Préparer les données de référence|TP 17.06 — Préparer les données de référence]]

## Validation

- [ ] Je sais expliquer la raison de chaque choix technique.
- [ ] Je reproduis les erreurs fréquentes et sais les diagnostiquer.
- [ ] J’ai tenté les six exercices avant de lire les corrections.
- [ ] Je lance `dotnet build` sur mon poste et note le résultat réel.

---
[[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/00 - Cours|← Précédent]] · [[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/00 - Cours|Suivant →]] · [[01 - Tableau de bord|Tableau de bord unique]]
