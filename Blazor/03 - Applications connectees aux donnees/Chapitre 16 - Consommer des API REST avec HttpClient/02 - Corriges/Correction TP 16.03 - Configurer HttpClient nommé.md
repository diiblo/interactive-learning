---
type: corrige
parcours: blazor
partie: 3
chapitre: 16
lot: 6
atelier: 3
tags: [blazor, corrige, lot-06]
---
# Correction TP 16.03 — Configurer HttpClient nommé

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

`Program.cs` :
```csharp
builder.Services.AddHttpClient("CarnetApi", c => {
    c.BaseAddress = new Uri("http://localhost:5168/");
    c.Timeout = TimeSpan.FromSeconds(5);
});
builder.Services.AddScoped<IRessourceApi, RessourceApi>();
```
Recopie les DTO et le service complets du cours chapitre 16. Ajoute leur namespace à `_Imports.razor` si nécessaire.

## Justification

La page ne connaît que `IRessourceApi` : elle peut être testée indépendamment de l’URL.

## À vérifier toi-même

- Le client nommé a une `BaseAddress` et un timeout.
- Aucune URL codée directement dans la page.

**Test négatif :** Supprime volontairement l’enregistrement du service, observe le message DI, puis restaure-le.

---
[[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/01 - Ateliers/TP 16.03 - Configurer HttpClient nommé|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/00 - Cours|Cours]]
