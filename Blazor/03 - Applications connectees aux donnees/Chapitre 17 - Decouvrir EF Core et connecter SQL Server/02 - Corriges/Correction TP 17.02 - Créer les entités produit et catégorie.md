---
type: corrige
parcours: blazor
partie: 3
chapitre: 17
lot: 6
atelier: 2
tags: [blazor, corrige, lot-06]
---
# Correction TP 17.02 — Créer les entités produit et catégorie

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

```csharp
public class Categorie {
 public int Id { get; set; }
 public required string Nom { get; set; }
 public List<Produit> Produits { get; set; } = [];
}
public class Produit {
 public int Id { get; set; }
 public required string Nom { get; set; }
 public decimal Prix { get; set; }
 public int Stock { get; set; }
 public int CategorieId { get; set; }
 public Categorie? Categorie { get; set; }
}
```

## Justification

La FK représente le lien au niveau SQL, les navigations sont des facilités EF Core ; `decimal` évite les imprécisions binaires usuelles des flottants.

## À vérifier toi-même

- Une catégorie possède plusieurs produits.
- Un produit référence au plus une catégorie, obligatoire au niveau FK.

**Test négatif :** Explique ce qui se passe si `CategorieId = 999` n’existe pas.

---
[[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/01 - Ateliers/TP 17.02 - Créer les entités produit et catégorie|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/00 - Cours|Cours]]
