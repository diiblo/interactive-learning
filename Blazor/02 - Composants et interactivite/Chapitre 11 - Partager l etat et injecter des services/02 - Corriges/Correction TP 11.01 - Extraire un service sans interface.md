---
type: corrige
parcours: blazor
chapitre: 11
partie: 2
atelier: 1
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 11.01 : Extraire un service sans interface

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

```csharp
namespace BlazorLab.Services;
public sealed class FavorisService
{
    private readonly List<string> titres = [];
    public IReadOnlyList<string> Titres => titres.AsReadOnly();
    public void Ajouter(string titre)
    {
        if (string.IsNullOrWhiteSpace(titre)) return;
        titres.Add(titre.Trim());
    }
}
```

## Explication

La liste reste modifiée uniquement par le service, ce qui clarifie la responsabilité.

## Cas de vérification

- Une insertion valide augmente la liste.
- La chaîne vide est ignorée.

**Attention :** N’expose pas une `List<string>` mutable directement comme propriété publique.

---

[[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/01 - Ateliers/TP 11.01 - Extraire un service sans interface|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
