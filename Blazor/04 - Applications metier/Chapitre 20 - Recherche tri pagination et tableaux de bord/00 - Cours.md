---
type: cours
parcours: blazor
partie: 4
chapitre: 20
lot: 7
tags: [blazor, cours, lot-07, listes]
---
# Chapitre 20 — Recherche, tri, pagination et tableaux de bord

> **Objectif :** créer un catalogue exploitable même quand le nombre de produits augmente ; distinguer calculs d'affichage et interrogation SQL.

**Prérequis :** Product Manager opérationnel (chapitre 18) et gestion des événements (chapitre 07).

## 1. Comprendre le parcours des données

```text
Recherche + filtre → requête bornée → tri stable → page demandée → lignes affichées
                       └───────────→ agrégats → indicateurs du dashboard
```

Pour quelques lignes de démonstration, filtrer en mémoire convient. Pour des milliers de produits, utilise une requête SQL avec `Where`, `OrderBy`, `Skip` et `Take` avant `ToListAsync()`. Évite de charger tous les produits pour ensuite les filtrer en Razor.

## 2. Filtrage lisible en mémoire

```csharp
IEnumerable<ProduitVue> filtrer(IEnumerable<ProduitVue> tous, string texte, int categorieId)
{
    return tous.Where(p =>
        (string.IsNullOrWhiteSpace(texte) || p.Nom.Contains(texte.Trim(),
                StringComparison.OrdinalIgnoreCase)) &&
        (categorieId == 0 || p.CategorieId == categorieId));
}
```

Sur les données mémoire, `StringComparison.OrdinalIgnoreCase` convient pour le laboratoire. Avec EF Core, cette surcharge n'est pas traduisible dans toutes les bases ; pour SQL Server, préfère la collation configurée et `EF.Functions.Like()` si nécessaire.

## 3. Interroger SQL Server efficacement

```csharp
public async Task<(int Total, List<Produit> Lignes)> PageAsync(
    string texte, int categorieId, int page, int taille)
{
    await using var db = await factory.CreateDbContextAsync();
    var q = db.Produits.AsNoTracking().AsQueryable();
    if (!string.IsNullOrWhiteSpace(texte))
        q = q.Where(p => p.Nom.Contains(texte.Trim()));
    if (categorieId > 0)
        q = q.Where(p => p.CategorieId == categorieId);

    var total = await q.CountAsync();
    var lignes = await q.OrderBy(p => p.Nom).ThenBy(p => p.Id)
        .Skip((Math.Max(1, page) - 1) * taille).Take(taille).ToListAsync();
    return (total, lignes);
}
```

Le service doit limiter `taille` (par exemple 1 à 100), valider `page >= 1` et utiliser un ordre stable (`ThenBy(p => p.Id)`). Les tris sur des champs choisis par l'utilisateur passent par une **liste autorisée**, jamais du SQL concaténé.

## 4. QuickGrid et pagination

La bibliothèque `Microsoft.AspNetCore.Components.QuickGrid` fournit un tableau pédagogique simple ; RadzenDataGrid (chapitre 14) peut être réutilisé dans un vrai écran métier. Exemple QuickGrid sur **une petite liste mémoire** :

```razor
@rendermode InteractiveServer
@using Microsoft.AspNetCore.Components.QuickGrid
<QuickGrid Items="vue.AsQueryable()" Pagination="pagination">
    <PropertyColumn Property="@(x => x.Nom)" Sortable="true" />
    <PropertyColumn Property="@(x => x.Prix)" Sortable="true" />
    <PropertyColumn Property="@(x => x.Stock)" />
</QuickGrid>
<Paginator State="pagination" />
@code {
    private PaginationState pagination = new() { ItemsPerPage = 5 };
    private List<ProduitVue> vue = new();
}
```

Ajoute le package QuickGrid compatible avec ta version de .NET (`dotnet add package Microsoft.AspNetCore.Components.QuickGrid`). Ne mélange pas la pagination interne de QuickGrid à un `Skip/Take` externe sans stratégie claire : pour SQL, utilise le mécanisme `ItemsProvider` / service paginé, ou une liste paginée contrôlée par tes propres boutons.

## 5. Calculer des indicateurs métier

Avec le petit laboratoire :

- **Nombre de produits** : `Count()`.
- **Valeur du stock** : `Sum(p => p.Prix * p.Stock)` en `decimal`.
- **Stock faible** : `Count(p => p.Stock < 5)`.
- **Statistiques par catégorie** : `GroupBy(p => p.CategorieId)`.

Pour une vraie base, agrège par requête SQL côté serveur. Précise toujours le sens de l'indicateur (stock à l'instant T, prix unitaire courant, etc.).

## 6. Vérifier les cas limites

Recherche vide, 0 résultat, dernière page incomplète, changement de filtre alors qu'on était page 4, deux noms identiques, produits supprimés pendant l'affichage. Après un changement de filtre, reviens à la première page et recalcule le total ; distingue les lignes affichées du **total filtré**.

## Ateliers à réaliser

- [[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/01 - Ateliers/TP 20.01 - Rechercher par nom|TP 20.01 — Rechercher par nom]]
- [[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/01 - Ateliers/TP 20.02 - Filtrer par categorie|TP 20.02 — Filtrer par categorie]]
- [[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/01 - Ateliers/TP 20.03 - Trier de facon stable|TP 20.03 — Trier de facon stable]]
- [[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/01 - Ateliers/TP 20.04 - Paginer sans perdre les lignes|TP 20.04 — Paginer sans perdre les lignes]]
- [[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/01 - Ateliers/TP 20.05 - Creer un tableau QuickGrid|TP 20.05 — Creer un tableau QuickGrid]]
- [[04 - Applications metier/Chapitre 20 - Recherche tri pagination et tableaux de bord/01 - Ateliers/TP 20.06 - Construire les cartes de statistiques|TP 20.06 — Construire les cartes de statistiques]]

## Validation

- [ ] Je peux expliquer les notions sans le corrigé.
- [ ] J’ai exécuté les manipulations dans mon propre environnement et vérifié les cas limites.
- [ ] J’ai terminé les six ateliers avant de consulter leurs corrections.
- [ ] J’ai relevé mes commandes, résultats et erreurs réels (aucun test présumé réussi).

---
[[04 - Applications metier/Chapitre 19 - Formulaires avances et relations entre entites/00 - Cours|← Précédent]] · [[04 - Applications metier/Chapitre 21 - Authentification avec ASP NET Core Identity/00 - Cours|Suivant →]] · [[01 - Tableau de bord|Tableau de bord unique]]
