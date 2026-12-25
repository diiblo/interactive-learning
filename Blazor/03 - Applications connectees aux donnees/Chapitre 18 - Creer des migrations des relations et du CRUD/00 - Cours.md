---
type: cours
parcours: blazor
partie: 3
chapitre: 18
lot: 6
tags: [blazor, cours, lot-06]
---
# Chapitre 18 — Appliquer des migrations et construire un CRUD persistant

> **Objectif :** Appliquer des migrations et construire un CRUD persistant. Prérequis : chapitres 01 à 17, projet `BlazorLab` en mode Interactive Server ; SDK .NET 10 LTS.

**Contrat pédagogique :** les exemples sont à intégrer dans le projet de formation ; seuls les ateliers effectués sont à cocher. Les snippets ne sont pas prétendus testés sur ta machine.

## 1. Ce qu'est une migration

Une migration représente une évolution **versionnée** du schéma : créer la table `Categories`, créer `Produits`, déclarer une clé étrangère et sa contrainte. Ce n'est pas « tout recréer à chaque démarrage ». Les migrations doivent être examinées avant application, notamment lorsqu'une colonne ou une table contient déjà des données.

Dans le projet qui contient `ProductDbContext` :

```powershell
dotnet build
dotnet ef migrations add InitialProductManager
dotnet ef migrations list
dotnet ef database update
```

Pour vérifier côté SQL Server (base de développement uniquement) :

```sql
SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES
 WHERE TABLE_TYPE = 'BASE TABLE' AND TABLE_SCHEMA = 'dbo';
SELECT * FROM dbo.__EFMigrationsHistory;
SELECT Id, Nom FROM dbo.Categories;
```

En équipe ou en production, prévisualise un script SQL idempotent : `dotnet ef migrations script --idempotent`. N'applique pas à une base partagée sans contrôle.

## 2. Concevoir un CRUD minimal et fiable

Le **CRUD** relie `Create`, `Read`, `Update`, `Delete`. Chaque opération a un effet vérifiable : insérer crée un nouvel ID ; modifier préserve l'ID ; supprimer un ID absent ne doit pas prétendre réussir. L'identifiant doit être généré par la base, pas par un `Max + 1` calculé en mémoire.

Une application efficace conserve la séparation :

```text
Composant Razor → IProductStore → EfProductStore → DbContext court → SQL Server
```

Les formulaires manipulent un **DTO validé**, pas directement une entité EF suivie pendant tout le circuit.

## 3. DTO validé et règles métier

```csharp
using System.ComponentModel.DataAnnotations;
public sealed class ProduitFormulaire
{
    public int Id { get; set; } // 0 pour créer
    [Required(ErrorMessage = "Nom obligatoire")]
    [StringLength(100, MinimumLength = 2)]
    public string Nom { get; set; } = "";
    [Range(typeof(decimal), "0.01", "1000000")]
    public decimal Prix { get; set; } = 1m;
    [Range(0, 100000)]
    public int Stock { get; set; }
    [Range(1, int.MaxValue, ErrorMessage = "Choisis une catégorie")]
    public int CategorieId { get; set; }
}
```

Même quand `EditForm` bloque la soumission invalide, le **service métier** vérifie à nouveau les bornes importantes, y compris l'existence de la catégorie. Les exceptions SQL ne sont pas des messages utilisateur.

## 4. Lire et enregistrer avec un contexte par opération

```csharp
public async Task<List<Produit>> TousAsync()
{
    await using var db = await factory.CreateDbContextAsync();
    return await db.Produits.Include(x => x.Categorie)
        .AsNoTracking().OrderBy(p => p.Nom).ToListAsync();
}
public async Task<int> SauverAsync(ProduitFormulaire f)
{
    await using var db = await factory.CreateDbContextAsync();
    if (!await db.Categories.AnyAsync(x => x.Id == f.CategorieId))
        throw new ArgumentException("Catégorie inconnue");
    if (f.Id == 0)
    {
        var p = new Produit { Nom=f.Nom.Trim(), Prix=f.Prix,
                              Stock=f.Stock, CategorieId=f.CategorieId };
        db.Produits.Add(p);
        await db.SaveChangesAsync();
        return p.Id;
    }
    var existant = await db.Produits.FindAsync(f.Id)
        ?? throw new KeyNotFoundException("Produit supprimé entre-temps");
    existant.Nom=f.Nom.Trim(); existant.Prix=f.Prix;
    existant.Stock=f.Stock; existant.CategorieId=f.CategorieId;
    await db.SaveChangesAsync();
    return existant.Id;
}
```

Pour supprimer, récupère d'abord le produit avec un contexte court, puis appelle `Remove` et `SaveChangesAsync`. Les pages contiendront une confirmation explicite en deux clics ; évite de supprimer « sur sélection ».

## 5. Vérifier le cycle de vie d'une opération

1. Démarre SQL Server, puis BlazorLab.
2. Crée `Clavier`, prix `49.90`, stock `8`, catégorie `Matériel`.
3. Recharge **entièrement** le navigateur : la ligne doit encore être là.
4. Modifie uniquement le stock à `5`, recharge : stock `5`.
5. Teste un prix négatif et un nom vide : aucune modification SQL.
6. Supprime après confirmation, puis vérifie dans SQL Server : la ligne a disparu.

## 6. À ne pas faire

Ne place pas un mot de passe SQL dans `.razor`, ne crée pas une migration par clic et ne garde pas un même `DbContext` comme état d'une session entière. Le **projet 02** fournit un exemple de référence complète dans `90 - Ressources/Fichiers-exemples/Lot-06/ProductManager/`, à copier dans un projet Blazor Web App créé avec le SDK approprié.

## Ateliers à réaliser

- [[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/01 - Ateliers/TP 18.01 - Créer la migration initiale|TP 18.01 — Créer la migration initiale]]
- [[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/01 - Ateliers/TP 18.02 - Appliquer la migration en développement|TP 18.02 — Appliquer la migration en développement]]
- [[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/01 - Ateliers/TP 18.03 - Créer un produit validé|TP 18.03 — Créer un produit validé]]
- [[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/01 - Ateliers/TP 18.04 - Mettre à jour sans changer la clé|TP 18.04 — Mettre à jour sans changer la clé]]
- [[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/01 - Ateliers/TP 18.05 - Supprimer après confirmation|TP 18.05 — Supprimer après confirmation]]
- [[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/01 - Ateliers/TP 18.06 - Tester le CRUD de bout en bout|TP 18.06 — Tester le CRUD de bout en bout]]

## Validation

- [ ] Je sais expliquer la raison de chaque choix technique.
- [ ] Je reproduis les erreurs fréquentes et sais les diagnostiquer.
- [ ] J’ai tenté les six exercices avant de lire les corrections.
- [ ] Je lance `dotnet build` sur mon poste et note le résultat réel.

---
[[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/00 - Cours|← Précédent]] · [[80 - Projets/Projet 02 - Product Manager/00 - Présentation|Suivant →]] · [[01 - Tableau de bord|Tableau de bord unique]]
