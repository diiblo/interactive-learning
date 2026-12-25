---
type: corrige
parcours: blazor
partie: 3
chapitre: 18
lot: 6
atelier: 1
tags: [blazor, corrige, lot-06]
---
# Correction TP 18.01 — Créer la migration initiale

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

```powershell
dotnet build
dotnet ef migrations add InitialProductManager
dotnet ef migrations list
```
Si la fabrique est enregistrée dans l'hôte, l’outil peut retrouver le contexte à la conception ; sinon un design-time factory peut être nécessaire.

## Justification

La migration est un diff de modèle versionné.

## À vérifier toi-même

- La migration contient catégories, produits, FK.
- Aucune base existante n’a été effacée.

**Test négatif :** Examine ce qu’une migration `DropColumn` ferait à des données non sauvegardées.

---
[[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/01 - Ateliers/TP 18.01 - Créer la migration initiale|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 18 - Creer des migrations des relations et du CRUD/00 - Cours|Cours]]
