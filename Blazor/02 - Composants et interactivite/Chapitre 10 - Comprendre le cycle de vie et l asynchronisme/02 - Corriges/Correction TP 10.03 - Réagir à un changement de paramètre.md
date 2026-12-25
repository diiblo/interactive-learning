---
type: corrige
parcours: blazor
chapitre: 10
partie: 2
atelier: 3
tags: [blazor, corrige, lot-04]
---
# Corrigé — TP 10.03 : Réagir à un changement de paramètre

> **À lire après tentative :** les extraits sont une solution de référence. S'ils sont ajoutés dans une page existante, fusionne les `@code` et les directives au lieu de les dupliquer.

## Proposition de solution

```razor
<!-- ResumeSection.razor -->
<p>@libelle</p>
@code {
    [Parameter] public int Section { get; set; }
    private string libelle = "";
    protected override void OnParametersSet() =>
        libelle = Section == 1 ? "En apprentissage" : "Révision";
}
```
Dans la page parente :
```razor
<ResumeSection Section="@section" />
<button @onclick="() => section = 1">Étudier</button>
<button @onclick="() => section = 2">Réviser</button>
@code { private int section = 1; }
```

## Explication

Changer le paramètre notifie l’enfant qui adapte son affichage.

## Cas de vérification

- Le libellé change sans recréer une nouvelle page.
- Les deux valeurs donnent des titres différents.

**Attention :** N’écrase pas inutilement l’état utilisateur à chaque passage dans `OnParametersSet`.

---

[[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/01 - Ateliers/TP 10.03 - Réagir à un changement de paramètre|Retour au TP]] · [[02 - Composants et interactivite/Chapitre 10 - Comprendre le cycle de vie et l asynchronisme/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
