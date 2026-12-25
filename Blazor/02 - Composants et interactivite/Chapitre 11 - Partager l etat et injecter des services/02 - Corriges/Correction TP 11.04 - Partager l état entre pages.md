---
type: corrige
parcours: blazor
chapitre: 11
partie: 2
atelier: 4
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 11.04 : Partager l état entre pages

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

```razor
@page "/resume-favoris"
@inject BlazorLab.Services.FavorisService Favoris
<h1>Résumé des favoris</h1>
<p>Total : @Favoris.Titres.Count</p>
<NavLink href="/favoris">Modifier</NavLink>
```

## Explication

Dans le même circuit, les deux pages obtiennent le même service scoped.

## Cas de vérification

- Le nombre reflète les ajouts dans le même circuit.
- Un rechargement complet et ses limites sont documentés.

**Attention :** Le stockage en mémoire n’est pas une persistance après F5.

---

[[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/01 - Ateliers/TP 11.04 - Partager l état entre pages|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 11 - Partager l etat et injecter des services/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
