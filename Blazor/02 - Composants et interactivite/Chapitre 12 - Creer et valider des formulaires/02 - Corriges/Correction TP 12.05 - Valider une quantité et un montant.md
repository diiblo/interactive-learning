---
type: corrige
parcours: blazor
chapitre: 12
partie: 2
atelier: 5
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 12.05 : Valider une quantité et un montant

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

```csharp
using System.ComponentModel.DataAnnotations;
namespace BlazorLab.Models;
public sealed class SaisieLigne
{
    [Range(1, 99)] public int ProduitId { get; set; } = 1;
    [Range(1, 1000)] public int Quantite { get; set; } = 1;
}
```
```csharp
// Contrôle défensif dans la méthode métier
if (saisie.Quantite is < 1 or > 1000) throw new ArgumentOutOfRangeException();
```

## Explication

Le modèle guide la saisie ; la couche métier protège les calculs.

## Cas de vérification

- La quantité 0 est rejetée.
- Les valeurs 1 et 1000 sont acceptées.

**Attention :** Un champ de formulaire validé ne dispense pas le service de contrôler les invariants métier.

---

[[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/01 - Ateliers/TP 12.05 - Valider une quantité et un montant|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
