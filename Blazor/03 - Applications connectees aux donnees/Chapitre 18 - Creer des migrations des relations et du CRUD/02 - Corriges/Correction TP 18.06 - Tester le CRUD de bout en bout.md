---
type: corrige
parcours: blazor
partie: 3
chapitre: 18
lot: 6
atelier: 6
tags: [blazor, corrige, lot-06]
---
# Correction TP 18.06 — Tester le CRUD de bout en bout

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

Recette (dans SQL Server **de test**) :
```sql
SELECT Id, Nom, Prix, Stock, CategorieId
FROM dbo.Produits ORDER BY Id;
```
Après insertion : 1 ligne de plus ; après mise à jour : même ID, stock changé ; après suppression : ligne absente. Compare les écrans et les données SQL.

## Justification

Tester une seule fois avec des données connues permet de distinguer absence de données, bugs d’UI et échec SQL.

## À vérifier toi-même

- Création, lecture, modification, suppression prouvées.
- Cas invalides sans effet sur SQL.

**Test négatif :** Soumets un formulaire incomplet, puis recharge SQL : le compteur de produits ne doit pas changer.

---
[[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/01 - Ateliers/TP 18.06 - Tester le CRUD de bout en bout|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/00 - Cours|Cours]]
