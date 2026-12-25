---
type: corrige
parcours: blazor
partie: 3
chapitre: 17
lot: 6
atelier: 3
tags: [blazor, corrige, lot-06]
---
# Correction TP 17.03 — Configurer le contexte et la précision

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

```csharp
modelBuilder.Entity<Produit>(e => {
 e.Property(x=>x.Nom).HasMaxLength(100).IsRequired();
 e.Property(x=>x.Prix).HasPrecision(18,2);
 e.HasOne(x=>x.Categorie).WithMany(c=>c.Produits)
  .HasForeignKey(x=>x.CategorieId).OnDelete(DeleteBehavior.Restrict);
});
```
Déclare aussi `DbSet<Produit>` et `DbSet<Categorie>` et le constructeur `DbContextOptions`.

## Justification

Le schéma s’exprime dans le modèle ; la règle `Restrict` évite la destruction implicite de produits lors d’une suppression de catégorie.

## À vérifier toi-même

- Le prix dispose d’une précision décimale explicite.
- Une catégorie ne peut pas être supprimée si des produits la référencent.

**Test négatif :** Essaie conceptuellement de supprimer une catégorie liée à un produit : la base doit refuser.

---
[[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/01 - Ateliers/TP 17.03 - Configurer le contexte et la précision|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/00 - Cours|Cours]]
