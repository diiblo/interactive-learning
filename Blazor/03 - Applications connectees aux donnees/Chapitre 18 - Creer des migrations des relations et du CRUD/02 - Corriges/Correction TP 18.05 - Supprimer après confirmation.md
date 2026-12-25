---
type: corrige
parcours: blazor
partie: 3
chapitre: 18
lot: 6
atelier: 5
tags: [blazor, corrige, lot-06]
---
# Correction TP 18.05 — Supprimer après confirmation

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

```csharp
await using var db = await factory.CreateDbContextAsync();
var p = await db.Produits.FindAsync(id);
if (p is null) return false;
db.Produits.Remove(p);
await db.SaveChangesAsync();
return true;
```
La page `Produits.razor` du projet 02 sépare `DemanderSuppression` et `ConfirmerSuppression`.

## Justification

La confirmation est une règle UI ; la suppression reste une opération du service.

## À vérifier toi-même

- Aucune suppression au premier clic.
- Après confirmation, le produit disparaît de la base.

**Test négatif :** Confirme la suppression d’un produit déjà supprimé : ne prétends pas qu’une ligne a été effacée.

---
[[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/01 - Ateliers/TP 18.05 - Supprimer après confirmation|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/00 - Cours|Cours]]
