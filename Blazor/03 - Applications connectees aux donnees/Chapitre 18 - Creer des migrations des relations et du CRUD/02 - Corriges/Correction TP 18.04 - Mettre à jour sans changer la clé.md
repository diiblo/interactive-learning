---
type: corrige
parcours: blazor
partie: 3
chapitre: 18
lot: 6
atelier: 4
tags: [blazor, corrige, lot-06]
---
# Correction TP 18.04 — Mettre à jour sans changer la clé

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

```csharp
await using var db = await factory.CreateDbContextAsync();
var p = await db.Produits.FindAsync(id)
        ?? throw new KeyNotFoundException("Produit absent");
p.Prix = prixValide;
p.Stock = stockValide;
await db.SaveChangesAsync();
```
Le modèle complet valide également le nom et la catégorie.

## Justification

EF suit l’entité chargée pendant l’opération et produit un UPDATE ciblé.

## À vérifier toi-même

- L’ID reste identique.
- Les valeurs modifiées persistent après redémarrage.

**Test négatif :** Un ID absent doit échouer sans créer un nouveau produit par erreur.

---
[[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/01 - Ateliers/TP 18.04 - Mettre à jour sans changer la clé|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/00 - Cours|Cours]]
