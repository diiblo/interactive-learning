---
type: cours
parcours: blazor
chapitre: 7
partie: 2
statut: a-faire
tags: [blazor, cours, lot-03]
---

# Chapitre 07 — Réagir aux événements utilisateur

> **Mission :** rendre CarnetDev interactif sans JavaScript manuel : un bouton répond au clic, une touche déclenche une action et un chargement asynchrone informe l'utilisateur.
>
> **Prérequis :** CarnetDev V2 du chapitre 06, projet `BlazorLab`, .NET 10, navigation et layout en place. **Ne recrée pas de projet.**

## 1. Pourquoi une page peut s'afficher sans répondre ?

Une page Razor peut être rendue sous forme de HTML statique. Le navigateur affiche alors titres et liens, mais les gestionnaires Blazor comme `@onclick` exigent un **mode de rendu interactif**. Le modèle choisi au lot 01 utilise `Server` avec interactivité globale (`--all-interactive`). Tu peux le vérifier dans `Components/App.razor` (rendu de `Routes`) et `Program.cs`. Si ton projet a été créé différemment, une page peut sélectionner explicitement `@rendermode InteractiveServer` si le serveur autorise ce mode ; il ne suffit pas de mettre une directive dans un projet non configuré.

**Test préalable :** dans la page du compteur fournie avec le modèle, clique et constate si le nombre évolue. Si rien ne se produit, vérifie d'abord l'interactivité et les erreurs du navigateur ou du terminal, avant de modifier ton gestionnaire.

## 2. Événement, gestionnaire et état

Crée `Components/Pages/Actions.razor` :

```razor
@page "/actions"
<PageTitle>Actions — CarnetDev</PageTitle>

<h1>Actions interactives</h1>
<p>Clics effectués : @clics</p>
<button type="button" @onclick="Incrementer">+1 clic</button>
<button type="button" @onclick="Reinitialiser">Réinitialiser</button>

@code {
    private int clics;
    private void Incrementer() => clics++;
    private void Reinitialiser() => clics = 0;
}
```

L'expression `@clics` affiche **l'état C#** ; `@onclick="Incrementer"` donne à Blazor une **méthode à exécuter**, sans l'appeler pendant le rendu. Après un événement Blazor, le composant est normalement recalculé et réaffiché automatiquement : un `StateHasChanged()` manuel est inutile ici. Utilise `type="button"` pour éviter une soumission involontaire si le bouton se retrouve plus tard dans un formulaire.

**Manipulation :** clique trois fois puis réinitialise. Tu dois observer `0 → 1 → 2 → 3 → 0`.

## 3. Transmettre une valeur avec une lambda

Lorsque plusieurs boutons appellent une même méthode avec des arguments différents, une expression lambda est pratique :

```razor
<button type="button" @onclick='() => Selectionner("Lecture")'>Lecture</button>
<button type="button" @onclick='() => Selectionner("Exercices")'>Exercices</button>
<p>Section choisie : @section</p>

@code {
    private string section = "Aucune";
    private void Selectionner(string valeur) => section = valeur;
}
```

Cette section est **un exemple isolé**. Si tu l'ajoutes dans `Actions.razor`, regroupe les variables et méthodes dans **un seul** bloc `@code` (plusieurs blocs sont permis, mais un bloc facilite la lecture). Une lambda exécute `Selectionner` seulement lors du clic, contrairement à une invocation immédiate écrite au mauvais endroit.

## 4. Lire les arguments d'événement

Pour connaître des informations sur un clic, accepte `MouseEventArgs` :

```razor
@using Microsoft.AspNetCore.Components.Web
<button type="button" @onclick="LireClic">Où ai-je cliqué ?</button>
<p>@position</p>

@code {
    private string position = "Pas encore de clic";
    private void LireClic(MouseEventArgs e) =>
        position = $"Position navigateur : {e.ClientX}, {e.ClientY}";
}
```

On peut aussi utiliser `KeyboardEventArgs` avec `@onkeydown`. Ne confonds pas les coordonnées `ClientX/ClientY` (fenêtre d'affichage) avec des coordonnées relatives au bouton. Le namespace est souvent déjà importé par le modèle ; ajouter `@using` dans la page le rend explicite.

## 5. Réagir au clavier sans modifier le formulaire

Avant de découvrir `@bind` au chapitre 08, nous pouvons lire un champ grâce à `@oninput` :

```razor
<input aria-label="Terme à rechercher"
       value="@terme"
       @oninput="e => terme = e.Value?.ToString() ?? string.Empty"
       @onkeydown="GererTouche" />
<p>@message</p>

@code {
    private string terme = "";
    private string message = "Appuie sur Entrée";
    private void GererTouche(KeyboardEventArgs e)
    {
        if (e.Key == "Enter")
            message = string.IsNullOrWhiteSpace(terme)
                ? "Saisis d'abord un terme."
                : $"Recherche demandée : {terme.Trim()}";
    }
}
```

`@oninput` met `terme` à jour pendant la saisie. Le cours suivant simplifiera cette écriture avec `@bind:event="oninput"`. **Accessibilité :** garde un `label` ou un `aria-label` et laisse l'utilisateur utiliser le clavier.

## 6. Traiter une action asynchrone correctement

Une simulation de chargement ne doit pas bloquer l'interface avec `Thread.Sleep`. Utilise `async Task` et `Task.Delay` :

```razor
<button type="button" disabled="@chargement" @onclick="ChargerAsync">
    @(chargement ? "Chargement…" : "Charger les objectifs")
</button>
<p role="status">@statut</p>

@code {
    private bool chargement;
    private string statut = "Prêt";

    private async Task ChargerAsync()
    {
        if (chargement) return;
        chargement = true;
        statut = "Chargement en cours…";
        try
        {
            await Task.Delay(800); // Simulation uniquement, pas une API réseau.
            statut = "Objectifs chargés (simulation).";
        }
        finally
        {
            chargement = false;
        }
    }
}
```

Dans un traitement Blazor, privilégie `Task` à `async void` pour laisser les erreurs remonter correctement. `try/finally` rend le bouton à nouveau cliquable même en cas d'échec. Le texte `role="status"` est lu sans déplacer le focus par de nombreux lecteurs d'écran.

## 7. Comportement natif et propagation

`@onclick:preventDefault` empêche l'action par défaut du navigateur (par exemple suivre un lien), mais ce n'est pas un mécanisme de sécurité. `@onclick:stopPropagation` limite la remontée **à l'intérieur de l'étendue des gestionnaires Blazor**, pas nécessairement sur tout le DOM. Ne l'utilise pas pour masquer un problème de conception. Pour ce lot, teste d'abord des boutons avec un comportement attendu clair.

## 8. Vérifier et diagnostiquer

| Symptôme | Point à inspecter |
|---|---|
| Le bouton apparaît mais ne répond pas | Mode de rendu interactif, connexion, erreurs du navigateur |
| « Handler introuvable » | Nom de méthode, majuscules, type du paramètre |
| Le compteur revient à zéro après rechargement | Normal : l'état local n'est pas encore persistant |
| Interface figée pendant le chargement | `Thread.Sleep` ou opération bloquante à remplacer par `await` |
| Bouton actif pendant le chargement | Vérifier `disabled="@chargement"` |

**Recette :** `dotnet build`, `dotnet watch run`, clic simple, clic répété, reset, clavier Entrée, message de chargement. Note les observations *réelles* ; les fichiers d'exemple ne prouvent pas que ton poste a été testé.

## 9. Six ateliers du chapitre

Les TP 07.01 à 07.06 créent la page `/actions` et l'enrichissent étape par étape. Après le dernier atelier, tu disposeras d'un espace interactif et testable, sans stockage de données ni appel HTTP.

**Porte de sortie :** expliquer à quoi sert un gestionnaire d'événement et pourquoi l'interactivité ne fonctionne pas sur une page purement statique.

---

[[01 - Fondamentaux et premieres interfaces/Chapitre 06 - Organiser les pages la navigation et les layouts/00 - Cours|← Chapitre 06]] · [[02 - Composants et interactivite/Chapitre 08 - Lier les donnees avec Data Binding/00 - Cours|Chapitre suivant →]] · [[01 - Tableau de bord|Suivi central]] · [[00 - Accueil|Accueil]]
