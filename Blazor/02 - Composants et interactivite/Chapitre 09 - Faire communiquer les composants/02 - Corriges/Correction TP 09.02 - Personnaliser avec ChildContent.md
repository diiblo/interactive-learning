---
type: corrige
parcours: blazor
chapitre: 9
partie: 2
atelier: 2
tags: [blazor, corrige, lot-03]
---

# Corrigé — TP 09.02 : Personnaliser avec ChildContent

> **Solution de référence :** compare avec ta réalisation avant de modifier tes fichiers. Les extraits peuvent s'ajouter à une page existante ; dans ce cas, fusionne les membres du bloc `@code` pour éviter les doublons.

## Implémentation commentée

```razor
<!-- CarteContenu.razor -->
<section class="carte-contenu">
    @ChildContent
</section>
@code { [Parameter] public RenderFragment? ChildContent { get; set; } }
```
```razor
<CarteContenu>
    <h2>Mes priorités</h2>
    <ul><li>Lire</li><li>Coder</li></ul>
</CarteContenu>
```

## Pourquoi cela fonctionne

Blazor passe le contenu entre les balises d’un composant au paramètre conventionnel `ChildContent`. Tu évites de coder en dur le contenu de la carte.

## Recette à exécuter sur ton poste

1. Les deux éléments de liste apparaissent.
2. Le parent choisit les textes.
3. Aucun HTML injecté avec `MarkupString` n’est nécessaire.

## Erreur fréquente

N’utilise pas du HTML construit depuis une chaîne non fiable pour remplacer un RenderFragment.

## À expliquer sans le cours

Explique quel événement ou paramètre déclenche la modification, où réside l'état C# et comment l'interface reçoit la nouvelle valeur.

---

[[02 - Composants et interactivite/Chapitre 09 - Faire communiquer les composants/01 - Ateliers/TP 09.02 - Personnaliser avec ChildContent|Retour à l’exercice]] · [[02 - Composants et interactivite/Chapitre 09 - Faire communiquer les composants/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
