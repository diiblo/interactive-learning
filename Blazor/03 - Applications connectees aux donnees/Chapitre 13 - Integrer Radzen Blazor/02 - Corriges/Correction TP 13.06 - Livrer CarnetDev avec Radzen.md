---
type: corrige
parcours: blazor
chapitre: 13
partie: 3
lot: 5
atelier: 6
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 13.06 : Livrer CarnetDev avec Radzen

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

Checklist de livraison :

```bash
dotnet restore
dotnet build
dotnet run
```

Tester manuellement `/`, `/parcours`, `/devis` (si intégrée), `/radzen-demo` ; puis noter les résultats dans la note `90 - Ressources/15 - Recette CarnetDev V5`.

Ne coche pas un succès non observé.

## Pourquoi cela fonctionne

Une version livrée inclut des tests de non-régression, pas seulement la nouvelle dépendance UI.

## Vérification personnelle

- Toutes les routes précédentes fonctionnent.
- Le thème et le script chargent sans erreur.
- Le rapport de recette mentionne les échecs éventuels.

**Test complémentaire :** Si le réseau NuGet est indisponible, conserver la preuve et ne pas déclarer le chapitre validé.

---

[[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/01 - Ateliers/TP 13.06 - Livrer CarnetDev avec Radzen|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
