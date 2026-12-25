---
type: corrige
parcours: blazor
partie: 3
chapitre: 18
lot: 6
atelier: 3
tags: [blazor, corrige, lot-06]
---
# Correction TP 18.03 — Créer un produit validé

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

```csharp
await using var db = await factory.CreateDbContextAsync();
if (f.Prix <= 0 || f.Stock < 0 || string.IsNullOrWhiteSpace(f.Nom))
    throw new ArgumentException("Données invalides");
var p = new Produit { Nom=f.Nom.Trim(), Prix=f.Prix,
 Stock=f.Stock, CategorieId=f.CategorieId };
db.Produits.Add(p);
await db.SaveChangesAsync();
return p.Id;
```
Le projet corrigé effectue en plus la vérification de la catégorie et de la longueur du nom.

## Justification

`SaveChangesAsync` insère la ligne et met à jour l’ID de l’entité suivie.

## À vérifier toi-même

- Un ID SQL est généré par la base.
- Un prix négatif est refusé avant sauvegarde.

**Test négatif :** Une catégorie 999 doit être refusée avant d’envoyer l’INSERT.

---
[[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/01 - Ateliers/TP 18.03 - Créer un produit validé|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/00 - Cours|Cours]]
