---
type: corrige
parcours: blazor
partie: 3
chapitre: 16
lot: 6
atelier: 4
tags: [blazor, corrige, lot-06]
---
# Correction TP 16.04 — Afficher la liste distante

> Solution pédagogique à intégrer dans le projet existant. Ce fichier ne constitue pas une preuve de compilation ou d’exécution.

## Solution guidée

La page type `RessourcesApi.razor` dans le cours utilise `OnInitializedAsync`, `IRessourceApi`, une liste et un `@foreach`. L’essentiel :
```razor
@inject IRessourceApi Api
@rendermode InteractiveServer
@code {
    private IReadOnlyList<RessourceApiDto> ressources = [];
    protected override async Task OnInitializedAsync() =>
        ressources = await Api.LireAsync();
}
```
Intègre les `@using` et une route unique. Utilise le rendu complet du cours pour `chargement` et `erreur`.

## Justification

`GetAsync` récupère la réponse ; le service la désérialise en `RessourceApiDto`.

## À vérifier toi-même

- 3 ressources s’affichent tant que l’API répond.
- Le DOM ne révèle pas d’identifiants sensibles.

**Test négatif :** Arrête l’API pendant le chargement, vérifie un message au lieu d’une page cassée.

---
[[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/01 - Ateliers/TP 16.04 - Afficher la liste distante|← Revenir au TP]] · [[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/00 - Cours|Cours]]
