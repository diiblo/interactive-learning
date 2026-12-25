---
type: corrige
parcours: blazor
partie: 3
chapitre: 17
lot: 6
atelier: 5
tags: [blazor, corrige, lot-06]
---
# Correction TP 17.05 — Lire sans suivi

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

```csharp
public async Task<List<Produit>> ListerAsync() {
 await using var db = await factory.CreateDbContextAsync();
 return await db.Produits.AsNoTracking()
   .OrderBy(x=>x.Nom).ToListAsync();
}
```
Inclure `using Microsoft.EntityFrameworkCore;` dans la classe et `factory` dans le constructeur.

## Justification

La fabrique crée un contexte court indépendant des rendus Blazor.

## À vérifier toi-même

- Le contexte est libéré après la requête.
- La lecture ne conserve pas de tracking inutile.

**Test négatif :** Exécuter la requête **avant** la migration provoque une erreur « table absente » : expliquer la cause.

---
[[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/01 - Ateliers/TP 17.05 - Lire sans suivi|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/00 - Cours|Cours]]
