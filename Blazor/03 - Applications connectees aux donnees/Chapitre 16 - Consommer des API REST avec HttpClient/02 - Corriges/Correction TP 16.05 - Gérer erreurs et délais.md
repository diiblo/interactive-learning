---
type: corrige
parcours: blazor
partie: 3
chapitre: 16
lot: 6
atelier: 5
tags: [blazor, corrige, lot-06]
---
# Correction TP 16.05 — Gérer erreurs et délais

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

```csharp
try { ressources = await Api.LireAsync(); }
catch (HttpRequestException) { erreur = "API indisponible."; }
catch (TaskCanceledException) { erreur = "Délai dépassé."; }
finally { chargement = false; }
```
Initialise `chargement = true`, `erreur = null` juste avant le `try` et désactive le bouton pendant le chargement.

## Justification

Les exceptions sont capturées au bord de l’interface ; le service conserve le diagnostic technique pour les journaux.

## À vérifier toi-même

- L’UI reste utilisable après échec.
- Le bouton de rechargement revient à l’état actif.

**Test négatif :** Change temporairement le port de `5168` à `5169`, puis reviens à `5168`.

---
[[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/01 - Ateliers/TP 16.05 - Gérer erreurs et délais|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/00 - Cours|Cours]]
