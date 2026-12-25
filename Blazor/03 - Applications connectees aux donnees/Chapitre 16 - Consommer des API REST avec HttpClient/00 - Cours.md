---
type: cours
parcours: blazor
partie: 3
chapitre: 16
lot: 6
tags: [blazor, cours, lot-06]
---
# Chapitre 16 — Consommer une API REST externe et traiter les états de chargement

> **Objectif :** Consommer une API REST externe et traiter les états de chargement. Prérequis : chapitres 01 à 15, projet `BlazorLab` en mode Interactive Server ; SDK .NET 10 LTS.

**Contrat pédagogique :** les exemples sont à intégrer dans le projet de formation ; seuls les ateliers effectués sont à cocher. Les snippets ne sont pas prétendus testés sur ta machine.

## 1. Pourquoi une API REST ?

Tu connais les services du chapitre 15. Une API est un contrat **HTTP** : une requête porte une méthode, une URL et parfois un corps JSON ; la réponse contient un statut et parfois un document JSON. `GET` lit, `POST` crée, `PUT` remplace, `DELETE` supprime. Une réponse `404` n'est pas un objet vide : c'est une information à traiter.

Dans **CarnetDev**, l'interface ne doit pas connaître les URL ni le JSON brut. L'interface appelle un service, et le service appelle une **API externe** avec `HttpClient`. Une Blazor Web App qui s'exécute côté serveur peut accéder directement à ses propres services métier ; appeler sa **propre** API par HTTP depuis le serveur est souvent inutile. Nous faisons ici un appel à un mini-serveur distinct pour apprendre les contrats. Pour WebAssembly, `HttpClient` s'exécute côté navigateur et les règles CORS sont importantes.

## 2. Monter une API locale reproductible

Crée un projet distinct pour les tests du chapitre (pas un projet par exercice) :

```powershell
dotnet new web -n CarnetApi -f net10.0
cd CarnetApi
```

Remplace son `Program.cs` par :

```csharp
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var ressources = new[]
{
    new RessourceDto(1, "Razor", 25),
    new RessourceDto(2, "EF Core", 40),
    new RessourceDto(3, "HttpClient", 30)
};
app.MapGet("/api/ressources", () => Results.Ok(ressources));
app.MapGet("/api/ressources/{id:int}", (int id) =>
    ressources.FirstOrDefault(r => r.Id == id) is { } res
        ? Results.Ok(res) : Results.NotFound());
app.Run();

record RessourceDto(int Id, string Titre, int DureeMinutes);
```

Lance l'API à une adresse stable (terminal A) :

```powershell
dotnet run --urls http://localhost:5168
```

Dans un navigateur ou un terminal, appelle `http://localhost:5168/api/ressources`. Attends **3 objets**. Ici l'API est volontairement en lecture seule : on ne confond pas le fait d'envoyer un `POST` avec une sauvegarde persistante.

## 3. Configurer un HttpClient nommé

Dans `BlazorLab/Program.cs`, **avant** `builder.Build()` :

```csharp
builder.Services.AddHttpClient("CarnetApi", client =>
{
    client.BaseAddress = new Uri("http://localhost:5168/");
    client.Timeout = TimeSpan.FromSeconds(5);
});
builder.Services.AddScoped<IRessourceApi, RessourceApi>();
```

La valeur d'URL sera déplacée dans une configuration adaptée à l'environnement dans un exercice. Une URL HTTP locale est acceptable **uniquement** pour cet atelier sur la machine ; une API sur Internet exige HTTPS. Évite de créer un `new HttpClient()` à chaque clic.

## 4. Définir un DTO et un service dédié

Dans `Services/IRessourceApi.cs` :

```csharp
public record RessourceApiDto(int Id, string Titre, int DureeMinutes);

public interface IRessourceApi
{
    Task<IReadOnlyList<RessourceApiDto>> LireAsync(CancellationToken ct = default);
}
```

Dans `Services/RessourceApi.cs` :

```csharp
using System.Net.Http.Json;
public sealed class RessourceApi(IHttpClientFactory factory) : IRessourceApi
{
    public async Task<IReadOnlyList<RessourceApiDto>> LireAsync(
        CancellationToken ct = default)
    {
        var client = factory.CreateClient("CarnetApi");
        using var response = await client.GetAsync("api/ressources", ct);
        response.EnsureSuccessStatusCode();
        return await response.Content.ReadFromJsonAsync<List<RessourceApiDto>>(
            cancellationToken: ct) ?? [];
    }
}
```

Les DTOs sont des contrats d'échange, pas des entités EF Core. Ils correspondent ici à la structure JSON retournée par l'API. Le `?? []` s'applique au JSON `null`, pas à une erreur HTTP : `EnsureSuccessStatusCode()` lance une exception en cas d'échec HTTP.

## 5. Afficher chargement, succès et erreur dans une page Razor

```razor
@page "/ressources-api"
@rendermode InteractiveServer
@inject IRessourceApi Api

<h1>Ressources distantes</h1>
@if (chargement) { <p>Chargement…</p> }
else if (erreur is not null) { <p role="alert">@erreur</p> }
else if (ressources.Count == 0) { <p>Aucune ressource.</p> }
else
{
    <ul>
    @foreach (var item in ressources) { <li>@item.Titre — @item.DureeMinutes min</li> }
    </ul>
}
<button @onclick="Charger" disabled="@chargement">Actualiser</button>

@code {
    private IReadOnlyList<RessourceApiDto> ressources = [];
    private bool chargement;
    private string? erreur;
    protected override async Task OnInitializedAsync() => await Charger();
    private async Task Charger()
    {
        if (chargement) return;
        chargement = true;
        erreur = null;
        try { ressources = await Api.LireAsync(); }
        catch (HttpRequestException) { erreur = "API indisponible ou réponse HTTP invalide."; }
        catch (TaskCanceledException) { erreur = "Délai d'attente dépassé."; }
        finally { chargement = false; }
    }
}
```

Ajoute l'`@using` du namespace `BlazorLab.Services` dans `_Imports.razor` si nécessaire. Teste API active, API arrêtée puis API réactivée. Si les données doivent être chargées une seule fois et sans double appel lors du prérendu, étudie `PersistentComponentState` (hors périmètre de ce premier TP).

## 6. Erreurs et sécurité : savoir diagnostiquer

| Situation | Diagnostic | Action |
|---|---|---|
| `Connection refused` | API locale arrêtée / mauvais port | Vérifier l'URL et le terminal A |
| `404` | Ressource inexistante | Distinguer « non trouvé » et réponse vide |
| `500` | Défaut serveur | Journaliser côté API, afficher un message neutre |
| `Timeout` | Réponse trop lente | Limiter et prévoir un état de reprise |
| CORS | Appel depuis un **navigateur** vers une origine distincte | Configurer CORS **sur l'API**, ne pas contourner la sécurité |

N'ajoute jamais de clé privée ou de chaîne de connexion serveur dans un composant WebAssembly. Les secrets restent côté serveur. La documentation Microsoft indique qu'un composant interactif serveur accède souvent mieux aux services du serveur sans appeler sa propre API par HTTP.

## 7. Points à retenir

`HttpClient` est un moyen de transport, pas la logique métier. Une application robuste sépare les erreurs réseau, le contenu vide et les erreurs de validation. Le statut HTTP **n'indique pas** que les données JSON sont correctes sur le plan métier.

## Ateliers à réaliser

- [[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/01 - Ateliers/TP 16.01 - Décrire une réponse HTTP|TP 16.01 — Décrire une réponse HTTP]]
- [[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/01 - Ateliers/TP 16.02 - Créer une API locale stable|TP 16.02 — Créer une API locale stable]]
- [[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/01 - Ateliers/TP 16.03 - Configurer HttpClient nommé|TP 16.03 — Configurer HttpClient nommé]]
- [[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/01 - Ateliers/TP 16.04 - Afficher la liste distante|TP 16.04 — Afficher la liste distante]]
- [[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/01 - Ateliers/TP 16.05 - Gérer erreurs et délais|TP 16.05 — Gérer erreurs et délais]]
- [[03 - Applications connectees aux donnees/Chapitre 16 - Consommer des API REST avec HttpClient/01 - Ateliers/TP 16.06 - Préparer les contrats pour Product Manager|TP 16.06 — Préparer les contrats pour Product Manager]]

## Validation

- [ ] Je sais expliquer la raison de chaque choix technique.
- [ ] Je reproduis les erreurs fréquentes et sais les diagnostiquer.
- [ ] J’ai tenté les six exercices avant de lire les corrections.
- [ ] Je lance `dotnet build` sur mon poste et note le résultat réel.

---
[[03 - Applications connectees aux donnees/Chapitre 15 - Organiser le code avec les services/00 - Cours|← Précédent]] · [[03 - Applications connectees aux donnees/Chapitre 17 - Decouvrir EF Core et connecter SQL Server/00 - Cours|Suivant →]] · [[01 - Tableau de bord|Tableau de bord unique]]
