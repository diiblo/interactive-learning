---
type: corrige
parcours: blazor
chapitre: 13
partie: 3
lot: 5
atelier: 5
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 13.05 : Comparer interface native et Radzen

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

Exemple de comparaison reproductible :

| Critère | HTML natif | Radzen |
|---|---|---|
| Clic | `@onclick` | `Click` |
| Style | CSS à écrire | thème Radzen |
| Dépendances | aucune supplémentaire | package NuGet |
| Accessibilité | à tester | à tester également |

```razor
<button @onclick="Ajouter">+1 natif</button>
<RadzenButton Text="+1 Radzen" Click="@Ajouter" />
@code { private int n; private void Ajouter() => n++; }
```

## Pourquoi cela fonctionne

La bibliothèque fait gagner du temps sur certains contrôles, mais n’annule pas les exigences de tests.

## Vérification personnelle

- Une grille de comparaison présente au moins quatre critères.
- Le choix technique est justifié sans supprimer la version native.
- Le comportement est identique lors du test.

**Test complémentaire :** Au zoom 200 %, vérifier que le texte reste lisible et qu’aucune action n’est inaccessible.

---

[[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/01 - Ateliers/TP 13.05 - Comparer interface native et Radzen|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
