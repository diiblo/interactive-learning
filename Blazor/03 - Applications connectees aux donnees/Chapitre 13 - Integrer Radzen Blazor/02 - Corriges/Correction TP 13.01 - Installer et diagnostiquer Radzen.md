---
type: corrige
parcours: blazor
chapitre: 13
partie: 3
lot: 5
atelier: 1
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 13.01 : Installer et diagnostiquer Radzen

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

```bash
git switch -c formation/lot-05
dotnet add package Radzen.Blazor
dotnet list package
dotnet build
```

L'instruction `dotnet add package` modifie le `.csproj`. Si elle échoue, vérifie la présence du fichier projet, la disponibilité du réseau NuGet et la version de .NET.

## Pourquoi cela fonctionne

Une dépendance UI est explicitement déclarée dans le projet et restaurée par NuGet.

## Vérification personnelle

- Le paquet figure dans le projet.
- Le projet compile sans erreurs liées à la nouvelle référence.
- La version utilisée est notée.

**Test complémentaire :** Sans connexion réseau, documenter l’échec plutôt que prétendre avoir installé le paquet.

---

[[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/01 - Ateliers/TP 13.01 - Installer et diagnostiquer Radzen|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
