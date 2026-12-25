---
type: cours
parcours: blazor
lot: 9
chapitre: 27
tags: [blazor, cours, lot-09]
---

# Chapitre 27 — Tester les composants avec bUnit

**Objectif :** produire des tests automatisés qui vérifient le rendu, les événements, les paramètres, les services et l'affichage selon l'état d'authentification.

## 1. Différencier les niveaux de test

- **Test unitaire C#** : vérifie une règle pure (`CalculerTtc`, vérification de plage, etc.).
- **Test de composant bUnit** : instancie un composant Razor et contrôle son HTML, ses paramètres, ses événements et son interaction avec les dépendances simulées.
- **Test d'intégration** : vérifie l'ensemble de plusieurs couches et éventuellement la base de données.
- **Test de bout en bout (E2E)** : automatise le vrai navigateur, les connexions et les parcours complets ; bUnit ne remplace pas Playwright.

bUnit n'est **pas** un outil de test navigateur réel. Un test de rendu réussi ne prouve ni la sécurité de l'API ni la réussite d'un déploiement.

## 2. Créer le projet de test

À partir de la solution Blazor existante :

```bash
dotnet new install bunit.template
dotnet new bunit --framework xunit -o BlazorLab.Tests
dotnet sln add BlazorLab.Tests/BlazorLab.Tests.csproj
dotnet add BlazorLab.Tests/BlazorLab.Tests.csproj reference BlazorLab/BlazorLab.csproj
dotnet test
```

Adapter `BlazorLab/BlazorLab.csproj` au vrai nom de la solution. Le modèle peut créer un projet test visant une version inférieure de .NET : aligner la cible sur **net10.0** lorsque l'application principale vise .NET 10. `bunit` doit être référencé dans le projet de tests. Vérifie sa version avec `dotnet list BlazorLab.Tests package`.

## 3. Un composant volontairement simple

Dans l'application, créer `Components/Shared/CounterBadge.razor` :

```razor
<p aria-label="compteur">@current</p>
<button type="button" @onclick="Incrementer">Ajouter</button>

@code {
    [Parameter] public int InitialValue { get; set; }
    private int current;
    protected override void OnInitialized() => current = InitialValue;
    private void Incrementer() => current++;
}
```

Le composant ne dépend ni de SQL Server, ni d'un compte Identity, ni d'une API. Il est donc idéal pour un premier test. Le fichier est fourni dans `90 - Ressources/Fichiers-exemples/Lot-09/bUnit`.

## 4. Tester le rendu et le clic

Dans le projet de tests, importer le namespace du composant ; exemple :

```csharp
using Bunit;
using Xunit;
using BlazorLab.Components.Shared;

public sealed class CounterBadgeTests : BunitContext
{
    [Fact]
    public void AfficheValeurEtIncrementeAuClic()
    {
        var cut = Render<CounterBadge>(parameters =>
            parameters.Add(x => x.InitialValue, 3));

        Assert.Equal("3", cut.Find("[aria-label='compteur']").TextContent);
        cut.Find("button").Click();
        Assert.Equal("4", cut.Find("[aria-label='compteur']").TextContent);
    }
}
```

`Render<T>` et `BunitContext` correspondent à l'API bUnit utilisée dans cette formation. Le projet de tests doit référencer le projet qui définit `CounterBadge`.

## 5. Tester les entrées et les services

`Render<T>(parameters => parameters.Add(...))` définit les paramètres du composant. Pour les dépendances injectées, enregistre un **fake** ou un mock via `Services.AddSingleton<IMonService>(fake)` avant de rendre le composant. Un composant de liste ne devrait pas avoir besoin d'une base SQL réelle pour vérifier « afficher le message Aucune donnée ».

Pour un événement `EventCallback`, enregistre une fonction de test, déclenche un clic et vérifie que la fonction a reçu la valeur attendue. Évite les attentes fixes (`Task.Delay` dans les assertions) : bUnit fournit `WaitForAssertion` ou `WaitForState` pour les mises à jour asynchrones.

## 6. Tester l'interface autorisée

Pour un composant qui utilise `AuthorizeView`, les tests bUnit peuvent configurer des états simulés :

```csharp
var auth = AddAuthorization();
auth.SetAuthorized("Alice");
auth.SetRoles("Administrateur");
var cut = Render<AdminLink>();
Assert.NotEmpty(cut.FindAll("a[href='/admin']"));
```

Un deuxième test sans rôle doit vérifier que le lien n'apparaît pas. **Attention :** ce test ne prouve PAS que `/api/admin` refuse une requête ; il faut un test d'intégration sur l'endpoint et son autorisation réelle.

## 7. Rendre les tests utiles dans le temps

- Une assertion par comportement clé ; éviter de tester les détails d'implémentation privés.
- Donner un nom qui expose le comportement (`Refuse_UneEntreeDunAutreCompte`).
- Reproduire d'abord le bug avec un test rouge, corriger le code, puis constater le test vert.
- Distinguer les faux doubles bUnit de vraies connexions externes.
- Exécuter `dotnet test` avant chaque fusion Git et, au lot 10, dans une pipeline CI/CD.

## Validation du chapitre

Je sais installer un projet bUnit, rendre un composant, cliquer, injecter un fake, simuler des rôles et expliquer ce que les tests n'assurent pas.

## Ateliers progressifs

- [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/01 - Ateliers/TP 27.01 - Installer le projet bUnit|TP 27.01 — Installer le projet bUnit]] · [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/02 - Corriges/Correction TP 27.01 - Installer le projet bUnit|Corrigé]]
- [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/01 - Ateliers/TP 27.02 - Vérifier un rendu HTML|TP 27.02 — Vérifier un rendu HTML]] · [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/02 - Corriges/Correction TP 27.02 - Vérifier un rendu HTML|Corrigé]]
- [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/01 - Ateliers/TP 27.03 - Tester un clic|TP 27.03 — Tester un clic]] · [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/02 - Corriges/Correction TP 27.03 - Tester un clic|Corrigé]]
- [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/01 - Ateliers/TP 27.04 - Tester Parameters et EventCallback|TP 27.04 — Tester Parameters et EventCallback]] · [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/02 - Corriges/Correction TP 27.04 - Tester Parameters et EventCallback|Corrigé]]
- [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/01 - Ateliers/TP 27.05 - Injecter un faux service|TP 27.05 — Injecter un faux service]] · [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/02 - Corriges/Correction TP 27.05 - Injecter un faux service|Corrigé]]
- [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/01 - Ateliers/TP 27.06 - Simuler les rôles et préparer la CI|TP 27.06 — Simuler les rôles et préparer la CI]] · [[05 - Architecture et production/Chapitre 27 - Tester les composants avec bUnit/02 - Corriges/Correction TP 27.06 - Simuler les rôles et préparer la CI|Corrigé]]

## Références et navigation

[[90 - Ressources/25 - Sources officielles - Lot 09|Sources vérifiées]] · [[01 - Tableau de bord|Suivi central]]

[[05 - Architecture et production/Chapitre 26 - Securiser les applications et les API/00 - Cours|← Précédent]] · Suite : chapitre 28 (lot 10 à venir)
