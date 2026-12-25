---
type: corrige
parcours: blazor
partie: 3
chapitre: 17
lot: 6
atelier: 6
tags: [blazor, corrige, lot-06]
---
# Correction TP 17.06 — Préparer les données de référence

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

```csharp
modelBuilder.Entity<Categorie>().HasData(
 new Categorie {Id=1, Nom="Logiciel"},
 new Categorie {Id=2, Nom="Matériel"});
```
Après `database update` au chapitre 18 :
```sql
SELECT Id, Nom FROM dbo.Categories ORDER BY Id;
```

## Justification

Les données `HasData` sont liées aux migrations ; ce n’est pas un enregistrement répété à chaque chargement du composant.

## À vérifier toi-même

- Deux catégories attendues dans le modèle.
- Le test SQL sera exécuté après migration au chapitre 18.

**Test négatif :** Que se passe-t-il si tu modifies l’ID de la catégorie dans une migration ultérieure ?

---
[[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/01 - Ateliers/TP 17.06 - Préparer les données de référence|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/00 - Cours|Cours]]
