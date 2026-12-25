---
type: cours
parcours: blazor
chapitre: 5
partie: 1
statut: a-faire
tags: [blazor, cours, lot-02]
---

# Chapitre 05 — Razor et création de composants

> **Mission :** faire passer la page `/parcours` de textes répétés à une interface rendue avec Razor et créer un premier composant réutilisable **sans encore étudier les paramètres ni les clics**.
>
> **Prérequis :** projet `BlazorLab` stable, trois routes fonctionnelles, chapitre 04 maîtrisé.

## 1. Razor mêle C# et balisage

Un composant `.razor` contient du balisage HTML, des directives commençant par `@` et, si nécessaire, du code C#. Une **page** est un composant possédant une directive `@page`. Un **composant réutilisable** n'a pas besoin d'avoir une route.

Voici un exemple complet et court ; place-le dans `Components/Pages/Parcours.razor` uniquement lorsque l'atelier correspondant te le demande :

```razor
@page "/parcours"
<PageTitle>Mon parcours — CarnetDev</PageTitle>

<h1>Mon parcours</h1>
<p>Formation : @nomFormation</p>

@code {
    private string nomFormation = "Blazor de A à Z";
}
```

Le navigateur affiche la valeur de `nomFormation`, et non `@nomFormation`. Razor évalue l'expression lors du rendu.

## 2. Afficher des expressions simples

Razor sait afficher des expressions : `@nomFormation`, `@DateTime.Now.Year` ou `@(2 + 3)`. Lorsque l'expression est complexe ou ambiguë, préfère les parenthèses `@(...)`.

```razor
<p>Chapitres disponibles : @(3 + 3)</p>
```

Pour un affichage dont la valeur ne doit pas être saisie par l'utilisateur, n'introduis pas encore `@bind`. Le data binding sera traité au chapitre 08.

## 3. Choisir une section à afficher avec `@if`

```razor
@if (coursPret)
{
    <p class="text-success">Parcours prêt pour le lot 02.</p>
}
else
{
    <p>Préparation en cours.</p>
}

@code {
    private bool coursPret = true;
}
```

L'instruction C# contrôle si le bloc HTML est rendu ou non. **Ne confonds pas** cette condition de rendu avec un événement utilisateur : ici, le booléen est fixé dans le code et ne change pas à la suite d'un clic.

## 4. Remplacer les listes répétées par `@foreach`

```razor
<h2>Chapitres déjà travaillés</h2>
<ol>
    @foreach (var chapitre in chapitres)
    {
        <li>@chapitre</li>
    }
</ol>

@code {
    private readonly List<string> chapitres =
    [
        "01 — Comprendre Blazor",
        "02 — Préparer l'environnement",
        "03 — Créer CarnetDev"
    ];
}
```

La syntaxe de collection `[...]` est prise en charge par le C# livré avec le SDK .NET 10. Une entrée de la liste produit un élément `<li>`. Ajouter une nouvelle entrée au tableau ne nécessite pas de copier-coller un nouveau bloc HTML.

## 5. Créer un composant sans route

Crée `Components/Shared/BadgeParcours.razor` :

```razor
<span class="badge bg-primary">Parcours Blazor</span>
```

Dans `Components/Pages/Parcours.razor`, ajoute d'abord :

```razor
@using BlazorLab.Components.Shared
```

Puis, à l'emplacement souhaité :

```razor
<BadgeParcours />
```

L'espace de noms `BlazorLab.Components.Shared` suppose que le projet généré au chapitre 02 s'appelle toujours `BlazorLab`. Si tu as renommé le projet, adapte le namespace. Il est aussi possible d'ajouter l'`@using` une seule fois dans `Components/_Imports.razor`, ce que nous ferons lors du TP dédié.

**Pourquoi ne pas encore passer le titre au composant ?** Les paramètres de composants et les événements parents/enfants seront étudiés au chapitre 09. Pour le moment, `BadgeParcours` affiche simplement un élément statique réutilisable.

## 6. Prendre soin du HTML produit

Une variable de type chaîne rendue avec `@variable` est **encodée en HTML** par Razor. Laisse ce comportement de protection : ne cherche pas à injecter du HTML brut avec `MarkupString` pour afficher un texte. Pour un titre, garde des niveaux logiques de `h1`, `h2`, `h3`, et utilise de vraies listes quand les éléments forment une énumération.

Si tu veux donner un style propre au composant, ajoute `BadgeParcours.razor.css` dans le même dossier :

```css
span { letter-spacing: .025em; }
```

Ce fichier est une feuille CSS isolée du composant (sa portée n'est pas un mécanisme de sécurité). Le nom de fichier doit correspondre exactement au composant.

## 7. Composer CarnetDev V2 progressivement

Conserve une page `/parcours` avec une seule liste, une section « état » conditionnelle et ton badge réutilisable. Dans `Home.razor`, tu peux afficher le même `<BadgeParcours />` : c'est cette réutilisation qui justifie d'avoir créé le composant.

Ne passe pas encore à une grille Radzen, à EF Core, aux formulaires ni à la communication parents/enfants. Le prochain chapitre traitera **le cadre commun autour des pages** : menu, layout et navigation.

## 8. Passage à la pratique

Les six TP te feront afficher une variable, une condition, une liste, expliquer l'encodage HTML, extraire un composant et assembler la page `/parcours`.

**Porte de sortie :** `dotnet build` sans erreur, `/parcours` contient une liste créée par `@foreach`, et le badge apparaît sur deux pages sans duplication de son balisage.

---

[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Suivi central]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 04 - Explorer la structure du projet Blazor/00 - Cours|← Chapitre précédent]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 06 - Organiser les pages la navigation et les layouts/00 - Cours|Chapitre suivant →]].
