---
type: corrige
parcours: blazor
chapitre: 10
partie: 2
atelier: 1
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 10.01 : Observer OnInitialized

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

```razor
@page "/cycle-vie"
<h1>Cycle de vie</h1>
<p>Initialisation de cette instance : @compteur</p>
@code {
    private int compteur;
    protected override void OnInitialized() => compteur++;
}
```

## Explication

Le compteur est un champ de l’instance, pas une variable globale. Une nouvelle instance redémarre à zéro.

## Cas de vérification

- Une page `/cycle-vie` s’affiche.
- Le nombre observé est expliqué à la lumière du prérendu.

**Attention :** La première requête et l’installation de l’interactivité peuvent créer deux instances : ne garantis pas une seule initialisation.

---

[[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/01 - Ateliers/TP 10.01 - Observer OnInitialized|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
