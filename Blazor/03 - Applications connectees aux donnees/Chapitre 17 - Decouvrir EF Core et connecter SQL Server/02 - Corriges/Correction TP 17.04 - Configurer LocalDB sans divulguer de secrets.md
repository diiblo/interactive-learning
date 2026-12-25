---
type: corrige
parcours: blazor
partie: 3
chapitre: 17
lot: 6
atelier: 4
tags: [blazor, corrige, lot-06]
---
# Correction TP 17.04 — Configurer LocalDB sans divulguer de secrets

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

```json
"ConnectionStrings": {
 "ProductDb": "Server=(localdb)\MSSQLLocalDB;Database=BlazorProductManagerDev;Trusted_Connection=True;TrustServerCertificate=True"
}
```
```csharp
builder.Services.AddDbContextFactory<ProductDbContext>(o =>
 o.UseSqlServer(builder.Configuration.GetConnectionString("ProductDb")));
```

## Justification

Interactive Server peut garder des services `Scoped` dans un circuit longtemps ; un DbContext n’est pas thread-safe.

## À vérifier toi-même

- L’application connaît une base de développement.
- Aucun mot de passe n’est enregistré dans le dépôt.

**Test négatif :** Sur Linux, LocalDB ne fonctionne pas : adapte vers une instance SQL Server accessible.

---
[[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/01 - Ateliers/TP 17.04 - Configurer LocalDB sans divulguer de secrets|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/00 - Cours|Cours]]
