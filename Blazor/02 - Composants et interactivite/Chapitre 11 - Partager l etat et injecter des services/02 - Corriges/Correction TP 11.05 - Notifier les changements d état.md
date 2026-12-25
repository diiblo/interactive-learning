---
type: corrige
parcours: blazor
chapitre: 11
partie: 2
atelier: 5
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 11.05 : Notifier les changements d état

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

Dans le service, ajouter :
```csharp
public event Action? Changements;
// après titres.Add(...)
Changements?.Invoke();
```
Dans `CompteurFavoris.razor` :
```razor
@implements IDisposable
@inject BlazorLab.Services.FavorisService Favoris
<strong>@Favoris.Titres.Count favoris</strong>
@code {
    protected override void OnInitialized() => Favoris.Changements += Refresh;
    private void Refresh() => _ = InvokeAsync(StateHasChanged);
    public void Dispose() => Favoris.Changements -= Refresh;
}
```

## Explication

Le service annonce l’évolution ; le composant abonné se réaffiche et libère son abonnement.

## Cas de vérification

- Le compteur est rafraîchi après chaque ajout.
- Le désabonnement est présent.

**Attention :** Un abonnement sans désabonnement peut conserver un composant détruit en mémoire.

---

[[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/01 - Ateliers/TP 11.05 - Notifier les changements d état|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
