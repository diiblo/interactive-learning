---
type: cours
parcours: blazor
chapitre: 11
partie: 2
lot: 4
tags: [blazor, cours, lot-04]
---
# Chapitre 11 — Partager l’état et injecter des services

> **Objectif :** Services, DI et partage d’état. **Prérequis :** CarnetDev V3 (chapitres 07–09), projet `BlazorLab`, .NET 10 et mode Interactive Server.

**Mode de travail :** lis chaque partie, teste le petit exemple puis effectue les six ateliers sans regarder leur corrigé.

## 1. Qui possède l'état ?

Dans CarnetDev V3, la page parente est propriétaire de sa liste. Tant qu'on navigue dans cette page, le contenu existe dans l'instance du composant. Pour partager les mêmes données entre **plusieurs pages non parentes**, nous pouvons utiliser un service enregistré dans le conteneur d'injection de dépendances.

| Emplacement | Portée pédagogique | Durée |
|---|---|---|
| Champ du composant | Une page ou un composant | Généralement jusqu'à sa destruction |
| Paramètre / `EventCallback` | Parent-enfant | Pendant l'existence du composant |
| Service `Scoped` en Interactive Server | Circuit utilisateur | Jusqu'à disparition de l'étendue, pas une base permanente |
| Stockage persistant | Au-delà d'un rechargement | À développer dans une autre partie |

Un service d'état ne remplace **pas** une base de données.

## 2. Injection de dépendances (`DI`)

La DI évite de créer des dépendances partout avec `new` ; le framework les construit et contrôle leur durée de vie.

Crée `Services/ObjectifsService.cs` :

```csharp
namespace BlazorLab.Services;
public sealed class ObjectifsService
{
    private readonly List<string> _titres = ["Apprendre les composants"];
    public IReadOnlyList<string> Titres => _titres;
    public event Action? Changements;
    public void Ajouter(string titre)
    {
        if (string.IsNullOrWhiteSpace(titre)) return;
        _titres.Add(titre.Trim());
        Changements?.Invoke();
    }
}
```

Ajoute dans `Program.cs` **avant** `builder.Build()` :

```csharp
builder.Services.AddScoped<BlazorLab.Services.ObjectifsService>();
```

Enfin, dans une page :

```razor
@inject BlazorLab.Services.ObjectifsService Objectifs
<button @onclick="() => Objectifs.Ajouter("Réviser l'injection")">Ajouter</button>
@foreach (var titre in Objectifs.Titres) { <p>@titre</p> }
```

En mode Interactive Server, `Scoped` suit en général le **circuit** de l'utilisateur, pas chaque appel HTTP. `Singleton` partagerait le même état avec plusieurs utilisateurs sur le serveur, ce qui serait dangereux pour des données personnelles.

## 3. Faire réagir plusieurs composants à un changement

Si une page lit les objectifs tandis qu'un autre composant les modifie, l'événement `Changements` permet de signaler que l'état a changé :

```razor
@implements IDisposable
@inject BlazorLab.Services.ObjectifsService Objectifs

<p>@Objectifs.Titres.Count objectifs</p>
@code {
    protected override void OnInitialized() => Objectifs.Changements += Actualiser;
    private void Actualiser() => _ = InvokeAsync(StateHasChanged);
    public void Dispose() => Objectifs.Changements -= Actualiser;
}
```

**Pourquoi désabonner ?** Le service peut vivre plus longtemps que le composant et conserver sa référence. On s'abonne **une fois** et on nettoie correctement. Si un événement provient d'un thread extérieur au contexte Blazor, `InvokeAsync` ramène le rendu sur le contexte adapté.

## 4. Différencier `Transient`, `Scoped`, `Singleton`

- `Transient` : nouvelle instance lors d'une nouvelle résolution ; approprié aux dépendances légères sans état partagé durable.
- `Scoped` : même instance au sein d'une étendue ; généralement un circuit en Interactive Server.
- `Singleton` : une instance partagée pour tout le serveur ; réservé aux services conçus pour le partage concurrent et ne portant pas l'état privé d'un utilisateur.

**Exercice de raisonnement :** deux navigateurs différents doivent-ils partager la liste de favoris ? Non : un service `Singleton` contenant cette liste serait une erreur de conception. Une ouverture d'un nouvel onglet peut aussi créer un autre circuit, selon la navigation et le scénario.

## 5. État à la navigation et limites de mémoire

Navigue entre deux pages qui injectent le même service scoped : les changements se retrouvent tant que le **même circuit interactif** est conservé. Un rechargement complet (`F5`) peut provoquer un nouveau circuit et une perte d'état. Ce n'est pas un bug du TP : il n'y a ni SQL Server, ni stockage local à ce stade.

**À retenir :** service d'état = mémoire de session d'interaction ; persistance = autre responsabilité. Nous ajouterons EF Core et SQL Server aux chapitres 17–18.

## 6. Fil rouge CarnetDev V4

La page `/favoris` modifie un service, et la page `/resume-favoris` en affiche la synthèse. Vérifie la mise à jour et la suppression de l'abonnement au moment de la navigation.

Fichiers de référence : `90 - Ressources/Fichiers-exemples/Lot-04/FavorisService.cs`, `Favoris.razor`, `ResumeFavoris.razor`.

## Ateliers à réaliser

- [[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/01 - Ateliers/TP 11.01 - Extraire un service sans interface|TP 11.01 — Extraire un service sans interface]]
- [[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/01 - Ateliers/TP 11.02 - Enregistrer et injecter le service|TP 11.02 — Enregistrer et injecter le service]]
- [[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/01 - Ateliers/TP 11.03 - Comparer les durées de vie|TP 11.03 — Comparer les durées de vie]]
- [[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/01 - Ateliers/TP 11.04 - Partager l état entre pages|TP 11.04 — Partager l état entre pages]]
- [[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/01 - Ateliers/TP 11.05 - Notifier les changements d état|TP 11.05 — Notifier les changements d état]]
- [[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/01 - Ateliers/TP 11.06 - Livrer les favoris CarnetDev V4|TP 11.06 — Livrer les favoris CarnetDev V4]]

## Validation

Explique sans recopier les différences vues dans ce chapitre, compile avec `dotnet build` et conserve les preuves de ton essai. **Les snippets ne sont pas des tests exécutés automatiquement.**

---

[[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/00 - Cours|← Précédent]] · [[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/00 - Cours|Suivant →]] · [[01 - Tableau de bord|Tableau de bord]] · [[00 - Accueil|Accueil]]
