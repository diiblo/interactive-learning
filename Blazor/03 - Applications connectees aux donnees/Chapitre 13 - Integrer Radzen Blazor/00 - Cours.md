---
type: cours
parcours: blazor
partie: 3
chapitre: 13
lot: 5
tags: [blazor, cours, lot-05]
---
# Chapitre 13 — Intégrer Radzen Blazor à CarnetDev

> **Compétence visée :** Installer et configurer Radzen Blazor. Pré-requis : Blazor Web App .NET 10, projet `BlazorLab` issu du lot 04, composants interactifs côté serveur et projet Quote Builder terminé ou compris.

**Méthode :** reproduis les exemples sur une branche Git, puis effectue les six TP de manière progressive. Les corrections se lisent après une tentative. Conserve les traces des essais réellement effectués.

## 1. Une bibliothèque UI, pas un remplacement de Blazor

Radzen Blazor est une bibliothèque open source de composants Razor (boutons, cartes, grilles, boîtes de dialogue, notifications…). Les concepts du lot 03 restent indispensables : `@bind`, `EventCallback`, mode interactif, injection de dépendances. **Un `RadzenButton` est un composant, pas une instruction C# ni un service distant.**

Prérequis de travail : le projet est une **Blazor Web App .NET 10** et ses pages interactives utilisent `@rendermode InteractiveServer` (ou la configuration Interactive Server globale déjà choisie dans les premiers lots). Un composant affiché en SSR statique ne peut pas traiter un clic côté Blazor.

Avant tout changement, effectue `git status` puis crée une branche `formation/lot-05`. Pour utiliser Radzen, installe le paquet dans le dossier contenant le fichier `.csproj` :

```bash
dotnet add package Radzen.Blazor
dotnet restore
dotnet build
```

Évite de fixer une version au hasard ; vérifie la compatibilité de la version résolue avec ton SDK. Pour les exemples de la formation, ne mélange pas l'ancienne application « Blazor Server » pré-.NET 8 et la Blazor Web App actuelle.

## 2. Les quatre points d'intégration

**`Components/_Imports.razor`** (ou celui utilisé par ton projet) :

```razor
@using Radzen
@using Radzen.Blazor
```

**`Program.cs`**, *avant* `builder.Build()` :

```csharp
builder.Services.AddRadzenComponents();
```

**`Components/App.razor`**, *dans* la balise `<head>` :

```razor
<RadzenTheme Theme="material" />
```

**`Components/App.razor`**, à la fin du `<body>`, après le script Blazor du modèle :

```html
<script src="_content/Radzen.Blazor/Radzen.Blazor.js"></script>
```

Pour utiliser Dialog, Notification, Tooltip ou ContextMenu, place **une seule** instance de l'hôte de composants Radzen dans `Components/Layout/MainLayout.razor` :

```razor
<RadzenComponents @rendermode="InteractiveServer" />
```

Si ton application est déjà en mode interactif au niveau global, le mode de rendu sur l'hôte peut être redondant : garde une configuration cohérente et évite de créer plusieurs hôtes. Ces instructions suivent le *Get started* officiel de Radzen pour les Blazor Web Apps récentes.

## 3. Transformer progressivement CarnetDev

Teste d'abord un composant simple dans `Components/Pages/RadzenDemo.razor` :

```razor
@page "/radzen-demo"
@rendermode InteractiveServer

<RadzenCard>
    <h1>Ma première interface Radzen</h1>
    <p>Tu conserves Razor et tes règles C#.</p>
    <RadzenButton Text="Tester le clic" Click="@Ajouter" />
    <p role="status">Nombre de clics : @clics</p>
</RadzenCard>

@code {
    private int clics;
    private void Ajouter() => clics++;
}
```

L'interface change, pas la logique événementielle. Ajoute le lien de navigation dans `NavMenu.razor` en utilisant `NavLink` plutôt qu'un deuxième menu parallèle.

## 4. Style, accessibilité et limites

Un thème Radzen ne dispense pas de tester le contraste, le focus clavier, l'ordre des titres, les messages d'erreur et les libellés des champs. Vérifie ton interface avec la touche Tab et un zoom de 200 %.

Ne remplace pas tout CarnetDev : garde les pages natives précédentes pour **comparer** Radzen et les composants HTML/Blazor déjà appris. Choisis un composant Radzen lorsque sa valeur (accessibilité, comportement avancé, cohérence visuelle) compense son coût de dépendance.

## 5. Diagnostic des problèmes habituels

| Symptôme | Première vérification |
|---|---|
| `RadzenButton` inconnu | paquet NuGet, `@using` et restauration |
| Aucun style | `RadzenTheme` dans la bonne partie d'`App.razor` |
| Clic inactif | page rendue en SSR statique plutôt qu'en mode interactif |
| Dialog/notification invisible | `AddRadzenComponents` et hôte `<RadzenComponents />` dans le layout |
| Erreur JS ou comportement incomplet | présence du script Radzen et console du navigateur |

Référence officielle : https://blazor.radzen.com/get-started et https://github.com/radzenhq/radzen-blazor .

## Les six ateliers du chapitre

- [[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/01 - Ateliers/TP 13.01 - Installer et diagnostiquer Radzen|TP 13.01 — Installer et diagnostiquer Radzen]]
- [[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/01 - Ateliers/TP 13.02 - Importer les composants et le theme|TP 13.02 — Importer les composants et le theme]]
- [[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/01 - Ateliers/TP 13.03 - Configurer les services et les hotes|TP 13.03 — Configurer les services et les hotes]]
- [[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/01 - Ateliers/TP 13.04 - Construire une carte interactive|TP 13.04 — Construire une carte interactive]]
- [[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/01 - Ateliers/TP 13.05 - Comparer interface native et Radzen|TP 13.05 — Comparer interface native et Radzen]]
- [[03 - Applications connectees aux donnees/Chapitre 13 - Integrer Radzen Blazor/01 - Ateliers/TP 13.06 - Livrer CarnetDev avec Radzen|TP 13.06 — Livrer CarnetDev avec Radzen]]

## Validation du chapitre

- [ ] Je peux expliquer **pourquoi** la solution fonctionne et citer un cas où elle échoue.
- [ ] J'ai réalisé les six ateliers et contrôlé le résultat dans un navigateur.
- [ ] J'ai lancé `dotnet build` sur mon application après intégration.
- [ ] Je n'ai pas coché les TP non essayés, même si j'ai lu les corrigés.

---

[[02 - Composants et interactivite/Chapitre 12 - Creer et valider des formulaires/00 - Cours|← Précédent]] · [[03 - Applications connectees aux donnees/Chapitre 14 - Creer des interfaces avancees avec Radzen/00 - Cours|Suivant →]] · [[01 - Tableau de bord|Suivi central]] · [[00 - Accueil|Accueil]]
