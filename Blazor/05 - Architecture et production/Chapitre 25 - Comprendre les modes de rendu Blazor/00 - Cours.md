---
type: cours
parcours: blazor
lot: 9
chapitre: 25
tags: [blazor, cours, lot-09]
---

# Chapitre 25 — Comprendre les modes de rendu Blazor

**Objectif :** choisir où un composant s'exécute et vérifier concrètement quand il est interactif. Le chapitre revient sur les notions étudiées au chapitre 01, mais cette fois sur un vrai laboratoire Blazor Web App.

## 1. Le rendu et l'interactivité sont deux questions différentes

Lorsqu'un utilisateur visite une page, le navigateur reçoit du HTML. Ce HTML peut être calculé sur le serveur ou généré ensuite côté client. Une page peut afficher du contenu sans posséder de connexion interactive Blazor : c'est le cas du **Static SSR**. Un gestionnaire `@onclick` ne suffit pas à rendre un composant interactif.

| Mode | Où s'exécute le composant ? | Clics Blazor | Usage typique |
|---|---|---|---|
| Static SSR | Serveur lors de la requête HTTP | Non | Page de présentation ou affichage d'information |
| Interactive Server | Serveur, interaction via connexion SignalR | Oui | Application métier avec accès serveur aux services |
| Interactive WebAssembly | Dans le navigateur après téléchargement | Oui | Interaction client lorsque la logique adaptée au navigateur s'y prête |
| Interactive Auto | Serveur au début, puis possibilité d'utiliser WebAssembly aux visites suivantes | Oui | Application nécessitant les deux types d'interactivité |

**Important :** Auto ne signifie pas que le composant quitte automatiquement un circuit serveur *pendant* sa session active. Le mode dépend de la disponibilité du bundle client et de la navigation ultérieure.

## 2. Créer un laboratoire séparé

Le plus simple est de créer `RenderModesLab` sans écraser le `TimeFlow` du lot 08. Lance `dotnet new blazor -h` pour vérifier les options du SDK installé. Crée une Blazor Web App avec l'interactivité serveur activée (et l'interactivité WebAssembly également si tu veux comparer les quatre modes). Dans Visual Studio, sélectionne **Blazor Web App** avec les modes appropriés et active l'authentification uniquement si nécessaire.

La configuration serveur dépend des modes activés. Dans le laboratoire **Interactive Server uniquement**, `Program.cs` comporte notamment :

```csharp
builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents();

// ... après builder.Build() :
app.MapRazorComponents<App>()
    .AddInteractiveServerRenderMode();
```

**Ne duplique pas** l'enregistrement existant du modèle. Pour WebAssembly/Auto, le modèle ajoute un projet `.Client` et sa configuration ; pars d'une nouvelle solution ou fais évoluer la configuration complète plutôt que de copier les deux lignes précédentes seules.

## 3. Vérifier les modes avec un composant

`Components/Pages/RenderProbe.razor` (projet serveur) :

```razor
@page "/render-probe"
@rendermode InteractiveServer

<h1>Laboratoire de rendu</h1>
<p>Emplacement : @RendererInfo.Name</p>
<p>Interactif : @RendererInfo.IsInteractive</p>
<p>Nombre : @count</p>
<button @onclick="Incrementer">Ajouter 1</button>

@code {
    private int count;
    private void Incrementer() => count++;
}
```

`@rendermode InteractiveServer` fonctionne si `InteractiveServer` est importé dans `_Imports.razor` (`@using static Microsoft.AspNetCore.Components.Web.RenderMode`). Sinon, utiliser `@rendermode Microsoft.AspNetCore.Components.Web.RenderMode.InteractiveServer`.

- Sur une page réellement **statique**, le HTML s'affiche mais le clic Blazor n'est pas géré.
- Avec **Interactive Server**, le clic modifie la valeur, une fois la connexion établie.
- `RendererInfo.IsInteractive` peut être `false` au **prérendu**, puis `true` lorsque l'interactivité démarre.

## 4. Comprendre le prérendu et ses pièges

Par défaut, un composant interactif peut être pré-rendu sur le serveur pour fournir un premier HTML. Ensuite, une instance interactive est établie. Cela peut entraîner **deux appels à `OnInitializedAsync`** et donc deux accès aux données si le code ne prévoit pas ce scénario. Évite les opérations avec effets de bord (création d'une facture, débit, envoi d'email) dans ce cycle. Pour les données, utilise une stratégie de persistance d'état adaptée (`PersistentComponentState`) si nécessaire.

Pour isoler une difficulté du laboratoire, tu peux comparer avec :

```razor
<RenderProbe @rendermode="@(new InteractiveServerRenderMode(prerender: false))" />
```

Cela illustre l'option de prérendu sur **une instance** ; un mode `@rendermode` sur une page ou sur `Routes` doit rester cohérent avec le niveau parent. Ce changement n'est **pas** une méthode générale de correction des bugs de chargement.

## 5. Modes globaux ou locaux

Une application peut configurer l'interactivité au niveau de `Routes` (globale) ou sur une page/un composant (locale). Le mode d'un composant enfant ne peut pas contredire les restrictions du parent : par exemple, ne tente pas de basculer arbitrairement un sous-composant serveur en WebAssembly depuis un parent interactif serveur. Les composants WebAssembly/Auto doivent pouvoir être compilés et exécutés dans le **projet client** et ne jamais dépendre de connexions SQL privées.

En Blazor Web App, l'authentification basée sur cookies et certaines pages de gestion de compte doivent parfois rester en contexte de requête HTTP normal (Static SSR). Voir `[ExcludeFromInteractiveRouting]` pour les pages destinées au rendu statique dans une application globalement interactive.

## 6. Choisir selon le besoin, pas selon une mode

- **TimeFlow** : pages authentifiées, EF Core côté serveur, opérations métier contrôlées → Interactive Server est un choix initial raisonnable.
- **Page documentation** : peu ou pas d'événements → Static SSR.
- **Interface avec calculs non sensibles exécutés côté client** : WebAssembly peut être pertinent si la taille de téléchargement et le fonctionnement offline potentiel le justifient.
- **Auto** : intéressant si les mêmes composants sont compatibles avec les deux environnements, mais complexifie les dépendances et les tests.

## Erreurs fréquentes

- Penser que `@onclick` fonctionne en Static SSR.
- Déployer une page `.Client` contenant une chaîne SQL ou un secret.
- Se fier au HTML initial pour déduire le mode effectif après connexion.
- Effectuer une écriture métier dans `OnInitializedAsync` en oubliant le prérendu.
- Installer WebAssembly pour tous les écrans sans besoin identifié.

## Validation du chapitre

Je sais identifier le mode d'un composant, reproduire un clic selon le mode, expliquer la différence entre prérendu et interactivité, et défendre un choix de rendu pour TimeFlow.

## Ateliers progressifs

- [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/01 - Ateliers/TP 25.01 - Comparer les quatre modes|TP 25.01 — Comparer les quatre modes]] · [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/02 - Corriges/Correction TP 25.01 - Comparer les quatre modes|Corrigé]]
- [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/01 - Ateliers/TP 25.02 - Préparer RenderModesLab|TP 25.02 — Préparer RenderModesLab]] · [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/02 - Corriges/Correction TP 25.02 - Préparer RenderModesLab|Corrigé]]
- [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/01 - Ateliers/TP 25.03 - Observer un clic selon le rendu|TP 25.03 — Observer un clic selon le rendu]] · [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/02 - Corriges/Correction TP 25.03 - Observer un clic selon le rendu|Corrigé]]
- [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/01 - Ateliers/TP 25.04 - Diagnostiquer le prérendu|TP 25.04 — Diagnostiquer le prérendu]] · [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/02 - Corriges/Correction TP 25.04 - Diagnostiquer le prérendu|Corrigé]]
- [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/01 - Ateliers/TP 25.05 - Ajouter WebAssembly sans exposer le serveur|TP 25.05 — Ajouter WebAssembly sans exposer le serveur]] · [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/02 - Corriges/Correction TP 25.05 - Ajouter WebAssembly sans exposer le serveur|Corrigé]]
- [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/01 - Ateliers/TP 25.06 - Justifier le rendu de TimeFlow|TP 25.06 — Justifier le rendu de TimeFlow]] · [[05 - Architecture et production/Chapitre 25 - Comprendre les modes de rendu Blazor/02 - Corriges/Correction TP 25.06 - Justifier le rendu de TimeFlow|Corrigé]]

## Références et navigation

[[90 - Ressources/25 - Sources officielles - Lot 09|Sources vérifiées]] · [[01 - Tableau de bord|Suivi central]]

[[04 - Applications metier/Chapitre 24 - Fichiers et JavaScript Interop/00 - Cours|← Chapitre 24]] · [[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/00 - Cours|Suite →]]
