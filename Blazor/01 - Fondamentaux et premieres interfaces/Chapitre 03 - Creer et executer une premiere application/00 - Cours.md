---
type: cours
parcours: blazor
chapitre: 3
partie: 1
statut: a-faire
tags: [blazor, cours, application]
---
# Chapitre 03 — Créer et exécuter une première application Blazor

> **Objectif pratique :** transformer `BlazorLab` en **CarnetDev**, un mini-site d'apprentissage composé d'une page d'accueil, d'une page « À propos » et d'une page « Mon parcours ».
>
> **Prérequis :** chapitre 02 terminé ; projet `BlazorLab` créé avec le modèle `blazor`, mode `Server`, option `--all-interactive`.

## 1. Premier lancement : observer avant de modifier

Depuis le dossier du projet :

```powershell
dotnet watch run
```

La page d'exemple peut présenter une page *Home*, un compteur ou la météo selon les options du modèle. **Ne copie pas un tutoriel correspondant à un ancien modèle `Blazor Server App`.** Nous utiliserons `Components/Pages` et les fichiers de Blazor Web App moderne.

Ouvre `Components/Pages/Home.razor`. Il commence généralement par `@page "/"`. Cette directive associe le composant à la racine du site ; elle n'est pas le titre visible de la page. Dans ce chapitre, nous allons remplacer le contenu d'accueil, mais pas supprimer sa route.

## 2. De l'URL à une page Razor

Voici une première page complète :

```razor
@page "/a-propos"
<PageTitle>À propos — CarnetDev</PageTitle>

<h1>À propos de CarnetDev</h1>
<p>Une application pour apprendre Blazor par la pratique.</p>
<a href="/">Revenir à l'accueil</a>
```

Enregistre ce fichier sous `Components/Pages/APropos.razor`. La route doit commencer par `/`. Le nom `APropos.razor` commence par une majuscule ; c'est une bonne convention pour nommer les composants Razor. `PageTitle` modifie le titre de l'onglet et n'ajoute pas un titre visible dans la page.

**Teste :** ouvre l'adresse `/a-propos`, puis clique sur le lien de retour. Si la page n'existe pas, lis attentivement le chemin du fichier et la route.

## 3. Mettre à jour l'accueil

Dans `Components/Pages/Home.razor`, conserve `@page "/"`, puis remplace le contenu principal par :

```razor
@page "/"
<PageTitle>CarnetDev — Accueil</PageTitle>

<h1>Bienvenue sur CarnetDev</h1>
<p>Mon laboratoire Blazor : apprendre, pratiquer, progresser.</p>

<nav aria-label="Liens du laboratoire">
    <a href="/a-propos">À propos</a>
    <a href="/parcours">Mon parcours</a>
</nav>
```

Un site peut posséder plusieurs `<nav>`. L'attribut `aria-label` aide à distinguer le menu du laboratoire des autres barres de navigation éventuelles. Nous apprendrons à centraliser ce menu dans un layout au chapitre 06.

## 4. Ajouter la page « Mon parcours »

Crée `Components/Pages/Parcours.razor` :

```razor
@page "/parcours"
<PageTitle>Mon parcours — CarnetDev</PageTitle>

<h1>Mon parcours</h1>
<p>Je commence par trois chapitres.</p>
<ol>
    <li>Comprendre Blazor</li>
    <li>Installer mon environnement</li>
    <li>Créer ma première application</li>
</ol>
<a href="/">Accueil</a>
```

Cette liste est **statique** : l'utilisateur ne modifie pas les chapitres. Au chapitre 05, nous découvrirons le code C# dans Razor, puis le data binding au chapitre 08. Nous ne brûlons pas les étapes.

## 5. Ajouter une ressource statique

Dépose une image SVG dans `wwwroot/images/carnetdev.svg` (un exemple est fourni dans `90 - Ressources/Fichiers-exemples`). Le navigateur accède aux fichiers publics de `wwwroot` via un chemin relatif à la racine du site :

```html
<img src="/images/carnetdev.svg"
     alt="Carnet ouvert représentant le parcours d'apprentissage"
     width="120" />
```

**Règle utile :** le fichier se trouve physiquement sous `wwwroot/images`, mais l'URL de l'image ne contient pas `wwwroot`. N'y stocke jamais des secrets.

## 6. Apporter du style sans tout casser

Blazor peut associer un fichier CSS à un composant grâce à **l'isolation CSS**. Pour mettre en forme l'accueil, crée `Components/Pages/Home.razor.css` :

```css
.intro-carnetdev {
    max-width: 45rem;
    padding: 1.5rem;
    border-radius: 0.75rem;
    background: #f3f6ff;
}

.intro-carnetdev a { margin-right: 1rem; }
```

Ajoute la classe `intro-carnetdev` à un élément parent du contenu de `Home.razor` :

```html
<section class="intro-carnetdev">
    <!-- Contenu de la page d'accueil -->
</section>
```

L'option CSS isolé est utile, mais elle n'est pas une protection de sécurité : elle limite principalement la portée du style généré.

## 7. Vérifier chaque modification

Après une modification importante :

1. Lis les erreurs éventuelles du terminal.
2. Lance `dotnet build` si le résultat semble douteux.
3. Ouvre la route concernée, et pas uniquement la page d'accueil.
4. Clique sur chaque lien ; vérifie l'adresse dans la barre du navigateur.
5. Actualise directement `/a-propos` puis `/parcours` pour confirmer le routage.
6. Observe l'affichage sur une fenêtre étroite ; les textes ne doivent pas déborder.

Si une erreur apparaît : annule **une seule modification à la fois**, puis vérifie. Ne remplace pas tout le projet lorsque seul un chemin d'image est faux.

## 8. Ce que l'on ne fait pas encore

Pas de base SQL, pas d'authentification, pas de composants Radzen, pas de formulaire dynamique. Ces éléments arrivent dans les parties suivantes. Une bonne première version est petite mais fonctionne correctement.

## 9. Recette du chapitre et passage au chapitre 04

**CarnetDev V1** est validé lorsque : l'accueil s'affiche, les deux pages supplémentaires sont accessibles directement, leurs liens de retour fonctionnent, l'image apparaît avec un texte alternatif, le style local s'applique et `dotnet build` réussit. Le dernier atelier demande de documenter ces résultats et de faire un commit Git.

### Passage à la pratique

Réalise les six ateliers dans l'ordre ; ils produisent **une seule application**, pas six projets jetables. Utilise les fichiers d'exemple uniquement comme référence ou en cas de blocage, et compare ton résultat avant de lire les corrigés.

---

[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Suivi]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 02 - Installer et configurer son environnement/00 - Cours|← Chapitre 02]] · [[02 - Programme|Voir la suite →]]
