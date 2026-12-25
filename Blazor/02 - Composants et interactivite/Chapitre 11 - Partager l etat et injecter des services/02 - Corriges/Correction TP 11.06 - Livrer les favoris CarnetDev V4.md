---
type: corrige
parcours: blazor
chapitre: 11
partie: 2
atelier: 6
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 11.06 : Livrer les favoris CarnetDev V4

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

Référence : `90 - Ressources/Fichiers-exemples/Lot-04/FavorisService.cs`, `Favoris.razor`, `ResumeFavoris.razor`.
Exemple de garde :
```csharp
var propre = titre.Trim();
if (string.IsNullOrWhiteSpace(propre) ||
    titres.Contains(propre, StringComparer.OrdinalIgnoreCase)) return;
```

## Explication

Une seule source de vérité évite les copies divergentes entre les pages.

## Cas de vérification

- Un titre valide apparaît une fois.
- Les comportements lors de F5 et d’un autre navigateur sont expliqués.

**Attention :** Le service scoped n’est pas conçu comme un stockage permanent.

---

[[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/01 - Ateliers/TP 11.06 - Livrer les favoris CarnetDev V4|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
