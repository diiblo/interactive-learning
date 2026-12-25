---
type: corrige
parcours: blazor
partie: 3
chapitre: 17
lot: 6
atelier: 1
tags: [blazor, corrige, lot-06]
---
# Correction TP 17.01 — Installer EF Core 10

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

```powershell
dotnet add package Microsoft.EntityFrameworkCore.SqlServer --version 10.*
dotnet add package Microsoft.EntityFrameworkCore.Design --version 10.*
dotnet tool install --global dotnet-ef --version 10.*
dotnet ef --version
dotnet build
```
Si l’outil existe : `dotnet tool update --global dotnet-ef --version 10.*`.

## Justification

Le provider SQL Server génère les requêtes adaptées ; l’outil EF prépare les migrations.

## À vérifier toi-même

- Les versions majeures concordent.
- `dotnet ef --version` fonctionne.

**Test négatif :** Si la restauration NuGet échoue, vérifie réseau/proxy, package et SDK plutôt que supprimer tout le projet.

---
[[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/01 - Ateliers/TP 17.01 - Installer EF Core 10|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/00 - Cours|Cours]]
