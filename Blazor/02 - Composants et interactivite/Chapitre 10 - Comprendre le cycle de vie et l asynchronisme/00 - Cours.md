---
type: cours
parcours: blazor
chapitre: 10
partie: 2
lot: 4
tags: [blazor, cours, lot-04]
---
# Chapitre 10 — Comprendre le cycle de vie et l’asynchronisme

> **Objectif :** Cycle de vie, chargements asynchrones et annulation. **Prérequis :** CarnetDev V3 (chapitres 07–09), projet `BlazorLab`, .NET 10 et mode Interactive Server.

**Mode de travail :** lis chaque partie, teste le petit exemple puis effectue les six ateliers sans regarder leur corrigé.

## 1. Une interface Blazor a une durée de vie

Quand un composant apparaît, Blazor crée son instance, lui transmet ses paramètres, l'initialise et produit son rendu. Lorsqu'il reçoit de nouveaux paramètres, il peut recalculer son affichage ; lorsqu'il disparaît, ses ressources doivent être libérées.

| Méthode | Quand l'utiliser | Piège courant |
|---|---|---|
| `OnInitialized[Async]` | Initialisation propre à l'instance, indépendante des changements de paramètres | Charger des données deux fois avec le prerendering |
| `OnParametersSet[Async]` | Recalcul lorsque des paramètres changent | Écraser sans cesse des modifications locales |
| `OnAfterRender[Async]` | Travail nécessitant un DOM interactif déjà rendu | Déclencher un rendu infini |
| `Dispose` / `DisposeAsync` | Libérer abonnements, timers et annulations | Oublier de se désabonner |

Avec le **prérendu** d'une Blazor Web App en mode Interactive Server, un composant peut être initialisé une première fois pour le HTML statique, puis à nouveau pour la phase interactive. N'en déduis pas qu'un appel de base de données sera toujours unique. Réserve les opérations non idempotentes à une stratégie explicitement contrôlée.

## 2. Premier chargement asynchrone

Crée une page `Components/Pages/Chargement.razor` :

```razor
@page "/chargement"
<h1>Chargement</h1>
@if (chargement)
{
    <p role="status">Chargement en cours…</p>
}
else
{
    <p>@message</p>
}

@code {
    private bool chargement = true;
    private string message = "";

    protected override async Task OnInitializedAsync()
    {
        await Task.Delay(400); // simulation, pas un vrai appel HTTP
        message = "Les données sont prêtes";
        chargement = false;
    }
}
```

**À observer :** le navigateur peut montrer l'indicateur en mode interactif ; suivant le prérendu et la rapidité de l'opération, l'état intermédiaire peut être peu visible. Ne simule pas un délai pour une application réelle : utilise des appels asynchrones effectifs (`HttpClient`, lecture de données, etc.).

## 3. Quand un paramètre change

Le composant `ResumeSection.razor` dépend de `Section` et doit répondre à son changement :

```razor
<p>Section : @Section — @libelle</p>
@code {
    [Parameter] public int Section { get; set; }
    private string libelle = "";

    protected override void OnParametersSet()
    {
        libelle = Section switch { 1 => "Début", 2 => "En cours", _ => "Libre" };
    }
}
```

`OnInitialized` serait inadapté : l'instance du composant peut être réutilisée avec une autre valeur de paramètre.

## 4. Rafraîchir un composant et éviter les erreurs

Lors d'un événement Blazor asynchrone, le framework provoque normalement un nouveau rendu à la fin du callback. Si un service ou un événement extérieur à Blazor déclenche une mise à jour, on peut revenir au contexte du rendu avec `InvokeAsync(StateHasChanged)`.

`OnAfterRenderAsync` n'entraîne **pas automatiquement** un nouveau rendu après la fin de sa tâche. Ne mets pas `StateHasChanged()` dans chaque `OnAfterRenderAsync` : cela peut provoquer une boucle infinie.

Pour les opérations longues, utilise un bloc `try/catch/finally` pour remettre les indicateurs dans un état cohérent, même en cas d'erreur.

## 5. Annulation et nettoyage

Un chargement peut être rendu inutile si l'utilisateur quitte la page. Un `CancellationTokenSource` permet de demander l'annulation d'une tâche qui accepte un token.

```csharp
private readonly CancellationTokenSource _cts = new();

private async Task ChargerAsync()
{
    try { await Task.Delay(3000, _cts.Token); }
    catch (OperationCanceledException) { /* annulation attendue */ }
}

public void Dispose() => _cts.Cancel();
```

Pour cet extrait, le composant doit déclarer `@implements IDisposable` et libérer également `_cts` dans `Dispose` dans le code réel. Un appel distant ne devient pas automatiquement transactionnel parce qu'un token est annulé.

## 6. Garde-fous pour CarnetDev V4

- Pas de travail lourd synchrone pendant le rendu.
- Pas de `async void` pour gérer les événements ; utiliser `Task`.
- Ne pas conserver une référence à un composant déjà détruit.
- Tester la navigation pendant un chargement.
- Ne pas confondre **chargement visuel** et **persistance**.

La démonstration complète se trouve dans `90 - Ressources/Fichiers-exemples/Lot-04/ChargementAvance.razor`.

## Ateliers à réaliser

- [[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/01 - Ateliers/TP 10.01 - Observer OnInitialized|TP 10.01 — Observer OnInitialized]]
- [[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/01 - Ateliers/TP 10.02 - Afficher un chargement asynchrone|TP 10.02 — Afficher un chargement asynchrone]]
- [[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/01 - Ateliers/TP 10.03 - Réagir à un changement de paramètre|TP 10.03 — Réagir à un changement de paramètre]]
- [[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/01 - Ateliers/TP 10.04 - Gérer une erreur réseau simulée|TP 10.04 — Gérer une erreur réseau simulée]]
- [[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/01 - Ateliers/TP 10.05 - Annuler lors de la navigation|TP 10.05 — Annuler lors de la navigation]]
- [[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/01 - Ateliers/TP 10.06 - Livrer la page Chargement avancé|TP 10.06 — Livrer la page Chargement avancé]]

## Validation

Explique sans recopier les différences vues dans ce chapitre, compile avec `dotnet build` et conserve les preuves de ton essai. **Les snippets ne sont pas des tests exécutés automatiquement.**

---

[[02 - Composants et interactivite/Chapitre 09 - Faire communiquer les composants/00 - Cours|← Précédent]] · [[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/00 - Cours|Suivant →]] · [[01 - Tableau de bord|Tableau de bord]] · [[00 - Accueil|Accueil]]
