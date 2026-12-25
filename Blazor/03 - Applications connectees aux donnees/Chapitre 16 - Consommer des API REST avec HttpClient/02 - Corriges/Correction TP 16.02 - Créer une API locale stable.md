---
type: corrige
parcours: blazor
partie: 3
chapitre: 16
lot: 6
atelier: 2
tags: [blazor, corrige, lot-06]
---
# Correction TP 16.02 — Créer une API locale stable

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

Créer `CarnetApi/Program.cs` avec l’exemple du cours, puis :
```powershell
dotnet run --urls http://localhost:5168
curl.exe http://localhost:5168/api/ressources
```
Ne crée pas une seconde application Blazor : `CarnetApi` est un serveur externe volontaire.

## Justification

Le serveur Minimal API expose des routes et retourne des objets sérialisés en JSON automatiquement.

## À vérifier toi-même

- Trois objets sont retournés sur `/api/ressources`.
- Une recherche d’ID inconnu retourne 404.

**Test négatif :** Teste `/api/ressources/0` et `/api/ressources/1`.

---
[[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/01 - Ateliers/TP 16.02 - Créer une API locale stable|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/00 - Cours|Cours]]
