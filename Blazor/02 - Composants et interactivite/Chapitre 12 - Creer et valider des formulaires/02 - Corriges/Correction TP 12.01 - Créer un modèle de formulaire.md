---
type: corrige
parcours: blazor
chapitre: 12
partie: 2
atelier: 1
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 12.01 : Créer un modèle de formulaire

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

```csharp
using System.ComponentModel.DataAnnotations;
namespace BlazorLab.Models;
public sealed class ProfilContact
{
    [Required, StringLength(60, MinimumLength = 2)]
    public string Nom { get; set; } = "";
    [Required, EmailAddress]
    public string Email { get; set; } = "";
    [Range(1, 20)]
    public int Experience { get; set; } = 1;
}
```

## Explication

La validation porte sur un objet concret et pas sur des chaînes arbitraires dispersées dans la page.

## Cas de vérification

- Le modèle possède des annotations sur trois propriétés.
- Une valeur hors limites est conceptuellement invalide.

**Attention :** Les annotations ne sont pas actives dans l’interface tant qu’aucun validateur n’est branché.

---

[[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/01 - Ateliers/TP 12.01 - Créer un modèle de formulaire|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
