---
type: cours
parcours: blazor
chapitre: 6
partie: 1
statut: a-faire
tags: [blazor, cours, lot-02]
---

# Chapitre 06 — Navigation et layouts dans Blazor

> **Mission :** faire évoluer **CarnetDev V2** vers un site cohérent : un menu commun, une page active visible et une mise en page alternative pour une page de lecture.
>
> **Prérequis :** chapitres 04 et 05 terminés, composant `BadgeParcours` et page `/parcours` opérationnels.

## 1. Une route n'est pas un fichier de menu

Dans les chapitres précédents, `@page "/parcours"` rend la page accessible. Mais rien n'ajoute automatiquement une entrée au menu. La navigation se construit séparément. Sur une Blazor Web App .NET 10, le composant `Routes.razor` emploie un `Router` pour trouver une page et peut lui attribuer une mise en page par défaut.

Dans `Components/Layout/NavMenu.razor`, nous allons placer les liens communs vers `/`, `/a-propos` et `/parcours` ; une quatrième page `/lecture` sera ajoutée à la fin du chapitre.

## 2. `NavLink` plutôt qu'une multitude de liens copiés

`NavLink` se comporte comme un lien mais ajoute la classe CSS `active` lorsqu'il correspond à l'URL courante :

```razor
<nav aria-label="Navigation principale de CarnetDev">
    <NavLink href="/" Match="NavLinkMatch.All">Accueil</NavLink>
    <NavLink href="/a-propos">À propos</NavLink>
    <NavLink href="/parcours">Mon parcours</NavLink>
</nav>
```

`NavLinkMatch.All` sur l'accueil évite de considérer `/` comme actif pour les autres pages. `NavLinkMatch.Prefix` est le comportement par défaut pour les autres liens. Le composant produit des éléments `<a>` accessibles.

Si tu remplaces le `NavMenu` du modèle, conserve les éléments utiles à ton projet ou documente ceux retirés. Les liens provisoires en double dans `Home.razor` peuvent ensuite être supprimés, **une fois** le menu global testé.

## 3. Mise en page commune avec `MainLayout`

Une page donne le contenu, un layout fournit le cadre. `Components/Layout/MainLayout.razor` doit hériter de `LayoutComponentBase` et inclure `@Body`, qui indique où apparaît la page sélectionnée.

```razor
@inherits LayoutComponentBase

<div class="site-shell">
    <header class="site-header">
        <strong>CarnetDev</strong>
    </header>
    <div class="site-content">
        <aside class="site-menu"><NavMenu /></aside>
        <main id="contenu-principal">@Body</main>
    </div>
</div>
```

Le layout possède son propre `MainLayout.razor.css`. **Important :** n'ajoute pas `@rendermode InteractiveServer` sur `MainLayout` : le paramètre `@Body` n'est pas sérialisable comme racine interactive. Le rendu interactif de l'application est déjà configuré dans le modèle des chapitres précédents. <https://learn.microsoft.com/en-us/aspnet/core/blazor/components/layouts?view=aspnetcore-10.0>

## 4. Le rôle de `Routes.razor`

Dans le routeur du modèle, repère une structure de ce type :

```razor
<Router AppAssembly="typeof(Program).Assembly">
    <Found Context="routeData">
        <RouteView RouteData="routeData" DefaultLayout="typeof(Layout.MainLayout)" />
        <FocusOnNavigate RouteData="routeData" Selector="h1" />
    </Found>
</Router>
```

Tu n'as **pas** besoin de réécrire `Routes.razor` pour ce chapitre : vérifie simplement la présence du `DefaultLayout`. Certaines versions de modèle ajoutent des composants ou options supplémentaires. `FocusOnNavigate` aide le parcours au clavier et la navigation assistée.

## 5. Soigner le style et la navigation au clavier

Crée ou adapte les CSS isolés `NavMenu.razor.css` et `MainLayout.razor.css`. Prévois un contraste lisible et un indicateur de focus (`:focus-visible`) :

```css
a.active { font-weight: 700; text-decoration: underline; }
a:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 3px; }
```

Avec un menu présent sur chaque page, l'utilisateur garde ses repères. Teste le menu avec **Tab**, Entrée et le rechargement direct d'une URL.

## 6. Introduire un layout spécialisé

Crée `Components/Layout/LectureLayout.razor` :

```razor
@inherits LayoutComponentBase

<div class="lecture-layout">
    <p><a href="/">← Retour à CarnetDev</a></p>
    <main>@Body</main>
</div>
```

Puis `Components/Pages/Lecture.razor` :

```razor
@page "/lecture"
@using BlazorLab.Components.Layout
@layout LectureLayout
<PageTitle>Lecture — CarnetDev</PageTitle>

<h1>Espace de lecture</h1>
<p>Cette page utilise un layout dédié.</p>
```

La directive `@layout` choisit explicitement le layout de la page. Ne mets pas cette directive dans `Components/_Imports.razor` au niveau racine : elle pourrait aussi être appliquée au layout lui-même et provoquer une boucle. Le layout spécialisé présente une page plus calme, avec son propre lien retour ; il n'est pas enveloppé une deuxième fois dans le layout principal.

## 7. Vérifier CarnetDev V2

**Routes attendues :** `/`, `/a-propos`, `/parcours`, `/lecture`. Depuis le menu commun, chaque page doit être accessible. Sur `/lecture`, le lien de retour remplace le menu du layout principal. Vérifie la classe `active`, le focus visible, l'absence de navigation dupliquée et la lisibilité sur mobile.

Exécute `dotnet build` après les modifications, puis `dotnet watch run`. Conserve les preuves sans les présenter comme des tests déjà réalisés.

## 8. Passage à la pratique

Les six ateliers te feront lire le routeur, centraliser les liens, personnaliser la navigation active, adapter le layout principal, construire un layout secondaire et livrer **CarnetDev V2**.

**Porte de sortie :** un seul menu commun, une page de lecture avec son propre layout, quatre routes opérationnelles et un commit Git.

---

[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Suivi central]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 05 - Maitriser Razor et creer des composants/00 - Cours|← Chapitre précédent]] · [[02 - Programme|Programme]].
