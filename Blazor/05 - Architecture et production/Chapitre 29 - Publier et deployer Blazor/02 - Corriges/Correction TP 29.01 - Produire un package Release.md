---
type: correction
parcours: blazor
lot: 10
chapitre: 29
numero: "29.01"
tags: [blazor, correction, lot-10]
---

# Corrigé TP 29.01 — Produire un package Release

## Démarche et solution de référence

À la racine de la solution :
```bash
dotnet restore
dotnet build -c Release --no-restore
dotnet test -c Release --no-build
dotnet publish ./BlazorLab/BlazorLab.csproj -c Release -o ./out/publish
```
Adapter chemins et nom. Si le dépôt ne comporte pas de tests, noter cette limite plutôt que simuler une exécution. Ne pas recopier de secrets dans la sortie. Vérifier `appsettings.json`, les assets et `BlazorLab.dll` (nom dépend du projet).

## Critère de validation

Le dossier de publication existe ; une commande `dotnet <application>.dll` peut être préparée depuis la sortie.

## Écart à analyser

Compare ta propre implémentation, les commandes et l’état de la solution. Cette correction est une démarche de référence **non exécutée ici** ; seul ton test peut confirmer la réussite sur ton poste.

[[05 - Architecture et production/Chapitre 29 - Publier et deployer Blazor/01 - Ateliers/TP 29.01 - Produire un package Release|Retour au TP]] · [[05 - Architecture et production/Chapitre 29 - Publier et deployer Blazor/00 - Cours|Retour au cours]] · [[01 - Tableau de bord|Suivi central]]
