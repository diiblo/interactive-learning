---
type: corrige
parcours: blazor
partie: 3
chapitre: 18
lot: 6
atelier: 2
tags: [blazor, corrige, lot-06]
---
# Correction TP 18.02 — Appliquer la migration en développement

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

```powershell
dotnet ef database update
```
```sql
SELECT MigrationId FROM dbo.__EFMigrationsHistory;
SELECT Id, Nom FROM dbo.Categories ORDER BY Id;
```
Résultat attendu : catégories ID 1 et 2.

## Justification

Le schéma SQL est créé une seule fois par migration appliquée.

## À vérifier toi-même

- Les deux catégories existent.
- La migration apparaît dans l’historique.

**Test négatif :** Ne teste pas `database update` sur une base de production ou personnelle existante.

---
[[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/01 - Ateliers/TP 18.02 - Appliquer la migration en développement|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/00 - Cours|Cours]]
