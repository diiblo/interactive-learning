---
type: cours
parcours: blazor
chapitre: 4
partie: 1
statut: a-faire
tags: [blazor, cours, lot-02]
---

# Chapitre 04 — Comprendre la structure d'une Blazor Web App

> **Mission :** savoir expliquer d'où vient une page, comment le serveur la présente et où placer les futurs fichiers de **CarnetDev V2**. Ne recrée pas le projet : reprends le `BlazorLab` du chapitre 03.
>
> **Prérequis :** `dotnet --version`, `dotnet build` réussit et les URL `/`, `/a-propos`, `/parcours` existent.

## 1. Observer avant de modifier

Ouvre `BlazorLab` dans ton IDE. Lance `dotnet watch run` dans un terminal ; dans un second terminal, exécute `dotnet build` **uniquement lorsque la session de compilation n'est pas en conflit**. Repère le nom du fichier `.csproj`, `Program.cs`, `Components/` et `wwwroot/`. Dans la Blazor Web App .NET 10 du lot 01, tous ces éléments vivent dans le projet serveur ; nous n'avons pas demandé de client WebAssembly séparé.

Une application n'est pas une collection de pages HTML isolées : le démarrage configure les services et la chaîne HTTP, le routeur localise les composants, puis le rendu produit le HTML. Selon le mode, la page peut ensuite devenir interactive.

```text
BlazorLab/
├── BlazorLab.csproj         ← SDK, framework cible et dépendances
├── Program.cs               ← démarrage de l'application ASP.NET Core
├── appsettings.json         ← configuration non secrète
├── appsettings.Development.json
├── Components/
│   ├── App.razor            ← document HTML racine et point d'entrée Blazor
│   ├── Routes.razor         ← routeur qui sélectionne la page
│   ├── _Imports.razor       ← directives Razor partagées
│   ├── Layout/
│   │   ├── MainLayout.razor ← mise en page de base
│   │   └── NavMenu.razor   ← liens de navigation
│   └── Pages/
│       ├── Home.razor       ← @page "/"
│       ├── APropos.razor    ← @page "/a-propos"
│       └── Parcours.razor   ← @page "/parcours"
└── wwwroot/                 ← ressources publiques (images, CSS, etc.)
```

**Important :** la liste est indicative. Le modèle peut proposer d'autres composants (météo, compteur, reprise de connexion). Ils ne doivent pas être supprimés uniquement parce qu'ils ne figurent pas dans le schéma.

## 2. `Program.cs` : le point d'entrée

Dans un projet généré avec le rendu interactif serveur, tu rencontreras notamment les appels suivants ; il s'agit d'extraits, **pas** d'un remplacement complet de ton `Program.cs` :

```csharp
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents();

var app = builder.Build();
// Les middlewares de sécurité, les assets et la configuration
// sont conservés depuis le modèle créé au chapitre 02.
app.MapRazorComponents<App>()
   .AddInteractiveServerRenderMode();
app.Run();
```

- `CreateBuilder` initialise l'hôte et les sources de configuration.
- `Services` reçoit les services requis par l'application.
- `Build` construit l'application.
- `MapRazorComponents<App>()` publie les composants Razor à partir de la racine.
- `Run()` démarre le serveur.

Ne retire pas les autres lignes du fichier. L'ordre des traitements HTTP et le mode de rendu ont un impact sur le fonctionnement. Les notions d'injection de dépendances seront approfondies au chapitre 11.

## 3. `App`, `Routes`, `_Imports` : trois responsabilités différentes

Dans `Components/App.razor`, cherche les balises HTML racines, l'élément `Routes`, les liens vers les styles et le script Blazor. Dans `Components/Routes.razor`, repère le composant `Router` et la configuration de la mise en page. Dans `Components/_Imports.razor`, observe les `@using` qui rendent certains espaces de noms accessibles aux composants Razor.

La directive `@page "/parcours"` appartient, elle, au fichier `Parcours.razor`. L'URL n'est **pas** dérivée automatiquement de `Parcours.razor` : elle dépend de cette directive.

**Exercice mental :** si `APropos.razor` s'ouvre à `/a-propos`, ce n'est pas parce que son nom contient « APropos », mais parce que son contenu déclare `@page "/a-propos"`.

## 4. Distinguer les responsabilités des dossiers

| Élément | Où le mettre ? | Pourquoi ? |
|---|---|---|
| Page accessible par URL | `Components/Pages/` | Elle déclare `@page` |
| Composant réutilisable | `Components/Shared/` (à créer) | Il n'a pas forcément de route |
| Menu / layout | `Components/Layout/` | Structure commune |
| Image publique | `wwwroot/images/` | Le navigateur peut demander l'URL correspondante |
| Secret d'application | **Pas dans `wwwroot`, ni dans Git** | Il faut employer une configuration secrète adaptée |

Dans une application créée avec WebAssembly, la répartition peut différer. Nous restons pour l'instant avec le modèle du premier lot.

## 5. Configuration et environnement

`appsettings.json` contient des réglages ordinaires ; `appsettings.Development.json` peut en préciser pour le développement. N'y place ni mot de passe ni clé privée. Pour une première expérimentation, ajoute dans `appsettings.Development.json` un objet **non sensible** :

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "CarnetDev": {
    "NomAffiche": "Mon laboratoire Blazor"
  }
}
```

Si le fichier contient déjà d'autres propriétés, **fusionne l'objet** sans écraser sa configuration. Il ne se passe rien sur la page tant qu'aucun composant ou code n'utilise cette valeur ; la configuration ne remplace pas l'affichage Razor.

## 6. Contrôle d'un fichier statique

L'image physique `wwwroot/images/carnetdev.svg` du chapitre 03 peut être référencée dans une page par `/images/carnetdev.svg`. La correspondance ne demande pas de faire apparaître `wwwroot` dans l'URL. Une image absente dans le navigateur invite d'abord à vérifier son nom exact et sa localisation.

## 7. Petit diagnostic guidé

**Symptôme :** `/a-propos` renvoie une page introuvable. Procède dans cet ordre : vérifier le fichier `.razor`, sa directive `@page`, les erreurs de compilation, puis la route réellement demandée. Si le site entier refuse de démarrer, remonte vers `Program.cs` et la sortie `dotnet build`.

## 8. Passage à la pratique

Réalise les six ateliers du chapitre dans l'ordre. Tu vas produire une carte du projet, un relevé du démarrage, une petite configuration, un inventaire des routes, un audit des ressources et une recette avant le chapitre 05.

**Porte de sortie :** pouvoir expliquer où modifier une page, où ajouter un composant et comment le navigateur obtient une image. Tu dois garder les trois routes du lot 01 opérationnelles.

---

[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Suivi central]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 03 - Creer et executer une premiere application/00 - Cours|← Chapitre 03]] · [[01 - Fondamentaux et premieres interfaces/Chapitre 05 - Maitriser Razor et creer des composants/00 - Cours|Chapitre suivant →]].
