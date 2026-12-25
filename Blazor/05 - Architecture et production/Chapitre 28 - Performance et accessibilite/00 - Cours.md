---
type: cours
parcours: blazor
lot: 10
chapitre: 28
tags: [blazor, cours, lot-10]
---


# Chapitre 28 — Optimiser les performances et l’accessibilité

**Objectif :** mesurer un problème avant de l'optimiser, limiter le travail de rendu et rendre les pages utilisables au clavier et avec les technologies d'assistance.

**Prérequis :** chapitres 07–12 (composants) et 20 (listes paginées). **Laboratoire :** une branche `perf-a11y` de BlazorLab ou un projet distinct. Ne commence pas par optimiser TimeFlow en production.

## 1. Mesurer avant de modifier

Une page qui semble lente peut souffrir du temps réseau, d'une requête SQL trop large, d'un rendu contenant trop d'éléments, ou d'un circuit Interactive Server déconnecté. Ces problèmes ne se corrigent pas de la même façon.

1. Choisis un scénario reproductible : ouvrir une page avec 10 000 éléments, filtrer, revenir en arrière.
2. Note **l'environnement**, le nombre de données, le mode de rendu et la façon de mesurer.
3. Ouvre les outils du navigateur (Network, Performance et Accessibility) ; relève le temps de chargement, la quantité transférée et les anomalies visibles.
4. Modifie **une seule variable**, puis refais la même mesure. Une valeur obtenue en Debug sur un PC ne doit pas devenir une promesse de production.

> La performance est un comportement observable, pas une impression. Conserve la preuve « avant / après » avec la méthode de mesure.

## 2. Pagination serveur ou virtualisation ?

**Pagination** : charger un sous-ensemble depuis SQL, par exemple 20 ou 50 lignes, avec un tri stable. Elle est adaptée à un tableau de gestion et évite de transmettre toute la base au navigateur. Pour une recherche de produits, appliquer d'abord filtre et tri, puis `Skip`/`Take` et un `CountAsync()` cohérent.

```csharp
var query = db.Products.AsNoTracking()
    .Where(p => p.Name.Contains(search));
var total = await query.CountAsync();
var page = await query.OrderBy(p => p.Id)
    .Skip(pageIndex * pageSize)
    .Take(pageSize)
    .Select(p => new ProductRow(p.Id, p.Name))
    .ToListAsync();
```

*Extrait à adapter :* `db`, `search`, `pageIndex`, `pageSize` et `ProductRow` doivent exister. **Ne charge pas toutes les entités avant de filtrer.** Assure un ordre déterministe pour éviter les pages instables.

**Virtualisation** : lorsque l'expérience impose un défilement continu, `<Virtualize>` réduit le nombre de lignes **affichées**, et `ItemsProvider` permet également de ne demander que la plage voulue. L'usage de `Items="uneGrandeListe"` réduit le rendu mais **pas** le volume déjà chargé en mémoire.

Exemple autonome à ajouter à une page Interactive Server :

```razor
@using Microsoft.AspNetCore.Components.Web.Virtualization
@rendermode InteractiveServer

<div style="height:320px;overflow-y:auto;" role="region" aria-label="Journal d'activités">
    <Virtualize Items="entries" Context="entry" ItemSize="44">
        <div style="height:44px" @key="entry.Id">@entry.Label</div>
    </Virtualize>
</div>

@code {
    private List<Entry> entries = Enumerable.Range(1, 10000)
        .Select(i => new Entry(i, $"Événement {i}"))
        .ToList();
    private record Entry(int Id, string Label);
}
```

Le code compare le coût de rendu. Pour un vrai historique volumineux, remplace la liste en mémoire par un fournisseur paginé, et vérifie que hauteur des lignes, zone de défilement et annulation des requêtes sont maîtrisées.

## 3. Éviter les recalculs et les rendus inutiles

Un événement `@onclick` provoque normalement un nouveau rendu du composant qui le gère. `StateHasChanged()` n'est pas un bouton « accélérer » : l'appeler à répétition augmente souvent le travail. Déplace la logique lourde dans un service, prévois `CancellationToken` pour les opérations annulables et **mesure** si la séparation de composants apporte un bénéfice.

- Préférer les calculs faits une seule fois ou les projections SQL ciblées.
- Sur les composants répétés, éviter la création inutile de milliers de sous-composants.
- Éviter de lancer une requête SQL sur chaque frappe (`@oninput`) sans délai ou action explicite.
- Ne modifier `ShouldRender()` qu'avec un comportement testé ; empêcher un rendu nécessaire peut masquer des changements d'état.
- Distinguer l'optimisation du HTML, celle du trafic WebAssembly et celle du serveur SignalR.

## 4. Accessibilité : commencer par le HTML sémantique

Une interface accessible n'est pas seulement un joli contraste. Elle doit rester utilisable **sans souris**, avec un ordre de focus logique, des libellés compréhensibles et une annonce claire des erreurs.

```razor
<EditForm Model="@filter" OnValidSubmit="Rechercher">
    <DataAnnotationsValidator />
    <div>
        <label for="search-term">Nom du produit</label>
        <InputText id="search-term" @bind-Value="filter.Term" />
        <ValidationMessage For="@(() => filter.Term)" />
    </div>
    <button type="submit">Rechercher</button>
</EditForm>

@code {
    private SearchFilter filter = new();
    private Task Rechercher() => Task.CompletedTask;
    private sealed class SearchFilter {
        [System.ComponentModel.DataAnnotations.Required(ErrorMessage="Indique un terme.")]
        public string Term { get; set; } = "";
    }
}
```

Ce formulaire exige les imports Blazor habituels, dont `Microsoft.AspNetCore.Components.Forms`. Le libellé est relié au champ via `for`/`id`. **N'utilise pas un placeholder comme unique label.** Pour une icône interactive, donne un nom accessible à son bouton ; pour une icône décorative, masque-la aux lecteurs d'écran.

## 5. Tester clavier, erreurs, navigation et contraste

**Recette manuelle minimale :** touche Tab depuis la barre d'adresse, puis Shift+Tab ; Entrée/Espace sur les contrôles ; navigation des titres ; zoom à 200 % ; affichage des erreurs sans couleur seule ; fermeture d'une boîte de dialogue avec retour du focus sur l'élément déclencheur. Un `div` avec `@onclick` n'est pas automatiquement un bouton clavier. Préfère `<button>`.

Un outil automatique (Lighthouse, axe DevTools, Accessibility Insights) peut signaler certains défauts. Il **ne remplace pas** les essais clavier ni les vérifications avec un lecteur d'écran. Pour les tableaux Radzen, teste la navigation et la restitution à l'aide des éléments réellement générés.

## 6. Appliquer à TeamDesk

Dans TeamDesk, le tableau des tâches combinera **pagination côté service** (pas de lecture intégrale), un filtre de projet et des boutons explicitement nommés. Le tableau de bord ne doit jamais charger les tâches d'autres utilisateurs pour les cacher ensuite par CSS. L'indicateur de performance est comparé avant/après, pas inventé.

### Erreurs fréquentes

| Symptôme | Cause probable | Vérification |
|---|---|---|
| Une liste met longtemps à s'afficher | Trop de nœuds DOM | Comparer 10 000 lignes et Virtualize |
| La pagination semble rapide mais consomme beaucoup | Toute la table est lue d'abord | Examiner les requêtes SQL exécutées |
| Le clavier reste bloqué dans un dialogue | Focus mal géré | Refaire Tab/Escape/retour du focus |
| Une erreur ne se comprend que par la couleur | Absence de texte d'erreur | Lire l'interface en niveaux de gris |

**À faire :** les 6 TP, du diagnostic au contrôle d'accessibilité. [[01 - Tableau de bord|Suivi central]].

### Documentation officielle

- [Optimiser le rendu dans Blazor (.NET 10)](https://learn.microsoft.com/en-us/aspnet/core/blazor/performance/rendering?view=aspnetcore-10.0)
- [Virtualisation des composants](https://learn.microsoft.com/en-us/aspnet/core/blazor/components/virtualization?view=aspnetcore-10.0)
