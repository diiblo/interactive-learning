---
type: corrige
parcours: blazor
chapitre: 13
partie: 3
lot: 5
atelier: 2
tags: [blazor, corrige, lot-05]
---
# Corrigé — TP 13.02 : Importer les composants et le theme

> Ce corrigé est une **solution de référence**, non la preuve d'une compilation. Adapte le namespace `BlazorLab` au nom réel de ton projet ; fusionne les directives et blocs `@code` avec les fichiers existants.

## Solution guidée

Dans `Components/_Imports.razor` :
```razor
@using Radzen
@using Radzen.Blazor
```

Dans `Components/App.razor` :
```razor
<head>
    <RadzenTheme Theme="material" />
    <!-- Conserver les autres balises du modèle -->
</head>
```

À la fin du `body` (sans effacer les scripts existants) :
```html
<script src="_content/Radzen.Blazor/Radzen.Blazor.js"></script>
```

## Pourquoi cela fonctionne

L’import évite de répéter les namespaces ; le thème et le script fournissent les ressources du package.

## Vérification personnelle

- La page de démonstration reconnaît `RadzenButton`.
- Les composants ont un style cohérent.
- Aucune erreur JS liée au script dans la console du navigateur.

**Test complémentaire :** Utiliser volontairement un chemin de script erroné et identifier l'erreur réseau 404, puis corriger.

---

[[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/01 - Ateliers/TP 13.02 - Importer les composants et le theme|Retour au TP]] · [[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/00 - Cours|Cours]] · [[01 - Tableau de bord|Suivi central]]
