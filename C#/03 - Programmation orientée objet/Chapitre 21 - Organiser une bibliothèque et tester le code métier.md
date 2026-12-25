---
title: "Chapitre 21 — Organiser une bibliothèque et tester le code métier"
type: cours
parcours: csharp-poo
ordre: 21
obligatoire: true
tags: [csharp, learning-by-doing, programmation-objet]
---

# Chapitre 21 — Organiser une bibliothèque et tester le code métier

> [!info] Dans le parcours
> [[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 3 — C# / .NET 10

**Objectif opérationnel :** Séparer les responsabilités en projets et écrire des vérifications automatiques lisibles.

**Prérequis :** Chapitres 15 à 20 ; méthodes, conditions, collections et exceptions.

**Méthode :** lis l’explication, exécute la démonstration dans son propre `Program.cs`, puis résous les ateliers avant d’ouvrir les corrigés.

## 1. Pourquoi séparer le code en projets ?

Jusqu'ici, la plupart des exemples tenaient dans `Program.cs`. Pour apprendre un concept, c'est pratique. Dans une application plus importante, mélanger console, règles métier et stockage dans un seul fichier rend les tests difficiles et favorise les erreurs.

Une **bibliothèque de classes** contient du code réutilisable, sans être elle-même une application à lancer. Une application console peut la référencer et appeler ses types publics. Nous construirons un composant `Helpdesk.Metier` et une application `Helpdesk.Console`.

## 2. Créer un projet bibliothèque et un projet console

Dans un **nouveau dossier vide**, ouvre un terminal et exécute ces commandes dans l'ordre :

```powershell
 dotnet new classlib -n Helpdesk.Metier -f net10.0
 dotnet new console -n Helpdesk.Console -f net10.0
 dotnet add Helpdesk.Console/Helpdesk.Console.csproj reference Helpdesk.Metier/Helpdesk.Metier.csproj
```

La dernière commande ajoute une **référence de projet**, c'est-à-dire le droit pour l'application console d'utiliser les classes compilées de la bibliothèque. La forme `dotnet add ... reference ...` reste acceptée avec .NET 10 ; une autre forme `dotnet reference add` existe également..

Supprime le fichier `Class1.cs` généré dans la bibliothèque, puis crée `Ticket.cs` :

```csharp
namespace Helpdesk.Metier;

public class Ticket
{
    public string Reference { get; }
    public bool EstClos { get; private set; }
    public Ticket(string reference)
    {
        Reference = reference;
    }
    public void Clore() { EstClos = true; }
}
```

`namespace Helpdesk.Metier;` déclare un **espace de noms** qui regroupe les types logiquement. `public class` rend le type accessible depuis un autre projet. La forme avec un point-virgule s'appelle *namespace à portée fichier*.

Dans `Helpdesk.Console/Program.cs`, écris :

```csharp
using Helpdesk.Metier;

Ticket ticket = new Ticket("INC-901");
ticket.Clore();
Console.WriteLine($"{ticket.Reference} : {ticket.EstClos}");
// INC-901 : True
```

L'instruction `using Helpdesk.Metier;` permet de désigner directement `Ticket` plutôt que `Helpdesk.Metier.Ticket`. Exécute :

```powershell
 dotnet run --project Helpdesk.Console/Helpdesk.Console.csproj
```

## 3. Une séparation simple des responsabilités

- **Métier** : données et règles propres aux tickets (création, validation, clôture).
- **Présentation** : demander une saisie, afficher une erreur ou un résultat dans la console.
- **Tests** : appeler le métier sans console interactive ni base de données.

Une règle comme « un ticket clos ne doit pas redevenir ouvert sans validation » n'appartient pas à `Console.WriteLine` ; elle appartient à la classe ou au service métier. Cette séparation simplifie les tests et prépare les futures interfaces graphiques.

## 4. Écrire un premier test sans dépendance externe

Une vérification doit comparer un **résultat obtenu** à un **résultat attendu** et échouer clairement en cas d'écart.

Dans un autre programme console de test, qui référence la bibliothèque, on peut utiliser :

```csharp
using Helpdesk.Metier;

Ticket ticket = new Ticket("INC-902");
Verifier(!ticket.EstClos, "Ticket neuf ouvert");
ticket.Clore();
Verifier(ticket.EstClos, "Ticket fermé après Clore");
Console.WriteLine("2 tests réussis");

static void Verifier(bool condition, string scenario)
{
    if (!condition)
        throw new InvalidOperationException($"ÉCHEC : {scenario}");
}
```

Cette méthode ne dépend d'aucun package NuGet, mais elle reste un **mini-harnais de vérification**, pas un framework complet. Pour créer un projet dédié, utilise `dotnet new console -n Helpdesk.Verifications -f net10.0` et ajoute sa référence vers `Helpdesk.Metier` comme pour l'application.

## 5. Découvrir xUnit : un vrai framework de tests (facultatif)

Avec une connexion et un accès NuGet, tu peux créer un projet `xunit` et lancer `dotnet test`. La restauration de packages est nécessaire : ne confonds pas l'absence de connexion NuGet avec un défaut de ton code métier. **Cette section est facultative** ; tous les exercices obligatoires peuvent être terminés avec le mini-harnais sans package tiers.

```powershell
 dotnet new xunit -n Helpdesk.Tests -f net10.0
 dotnet add Helpdesk.Tests/Helpdesk.Tests.csproj reference Helpdesk.Metier/Helpdesk.Metier.csproj
 dotnet test Helpdesk.Tests/Helpdesk.Tests.csproj
```

Exemple à placer dans un fichier de test du projet xUnit (en remplaçant le test généré) :

```csharp
using Helpdesk.Metier;
using Xunit;

public class TicketTests
{
    [Fact]
    public void UnTicketPeutEtreClos()
    {
        Ticket ticket = new Ticket("INC-10");
        ticket.Clore();
        Assert.True(ticket.EstClos);
    }
}
```

`[Fact]` marque une méthode de test ; `Assert.True` exige que le résultat soit vrai. Ce test ne demande aucune interaction clavier et peut être exécuté automatiquement après chaque changement de la bibliothèque.

## 6. Tester plusieurs scénarios, pas seulement le chemin heureux

Pour un ticket, pense à vérifier l'état initial, la clôture, les appels répétés et les valeurs invalides si la classe prévoit leur gestion. Un test n'est utile que si son échec signale clairement la règle violée.

**Ne modifie pas un test pour le faire « passer » si le comportement métier demandé est faux.** Corrige plutôt la logique, ou précise un contrat qui était ambigu.

> [!note] Prochaine partie
> Les fichiers, les API HTTP, les événements, WinForms et SQL Server appartiennent aux applications professionnelles. Ils ne sont pas requis dans les ateliers de cette partie 3. Le chapitre 21 prépare seulement l'organisation du code et des tests.

## Ateliers — essaie avant de lire le corrigé

> [!question]- Atelier 21.1 — Référencer une bibliothèque (Pratique guidée)
> **À réaliser :** Crée `Bibliotheque.Metier` et `Bibliotheque.Console` avec la CLI .NET 10. Ajoute la référence de projet. Dans la bibliothèque, crée `public class Calculatrice` contenant `Additionner(int a, int b)`. Dans la console, affiche la somme de 7 et 5.
>
> **Résultat attendu :** `12` affiché par `dotnet run --project Bibliotheque.Console/Bibliotheque.Console.csproj`.
>
> > [!tip]- Indice facultatif
> > La classe publique doit être dans un `namespace`. Le projet console doit référencer le fichier `.csproj` de la bibliothèque.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > **Fichier 1 — `Bibliotheque.Metier/Calculatrice.cs` :**
> >
> > ```csharp
> > namespace Bibliotheque.Metier;
> >
> > public class Calculatrice
> > {
> >     public int Additionner(int a, int b) => a + b;
> > }
> > ```
> >
> > **Fichier 2 — `Bibliotheque.Console/Program.cs` :**
> >
> > ```csharp
> > using Bibliotheque.Metier;
> >
> > Calculatrice calculatrice = new Calculatrice();
> > Console.WriteLine(calculatrice.Additionner(7, 5)); // 12
> > ```
> >
> > Crée les deux projets en adaptant les commandes de la section 2 (`Bibliotheque.Metier` et `Bibliotheque.Console`), puis ajoute la référence et exécute la console.
> >
> > **Pourquoi cette solution ?** La référence de projet connecte les deux assemblages ; `using` simplifie l'accès au namespace. Les deux extraits sont placés dans deux fichiers différents.
> >
> > **Vérifications complémentaires :** Teste 0 + 0 puis -2 + 3. Les commandes de création et référence sont indiquées dans le cours.

> [!question]- Atelier 21.2 — Écrire trois vérifications sans NuGet (Mise en application)
> **À réaliser :** Pour la classe `Calculatrice`, crée une console de vérification autonome avec une méthode `Verifier(bool condition, string description)`. Vérifie 2 + 3, -2 + 2 et 0 + 0. Une vérification ratée doit lever `InvalidOperationException` avec une description.
>
> **Résultat attendu :** Trois vérifications réussies et `3 tests réussis`.
>
> > [!tip]- Indice facultatif
> > Appelle `Verifier` sur chaque comparaison puis affiche le message final.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > Calculatrice calculatrice = new Calculatrice();
> > Verifier(calculatrice.Additionner(2, 3) == 5, "somme positive");
> > Verifier(calculatrice.Additionner(-2, 2) == 0, "valeurs opposées");
> > Verifier(calculatrice.Additionner(0, 0) == 0, "zéro");
> > Console.WriteLine("3 tests réussis");
> >
> > static void Verifier(bool condition, string description)
> > {
> >     if (!condition) throw new InvalidOperationException(description);
> > }
> > class Calculatrice
> > {
> >     public int Additionner(int a, int b) => a + b;
> > }
> > ```
> >
> > **Pourquoi cette solution ?** La vérification échoue immédiatement si le résultat est différent de l'attendu. Ce mécanisme peut être repris dans une console de tests dédiée qui référence la bibliothèque.
> >
> > **Vérifications complémentaires :** Change volontairement le résultat attendu de la première assertion en 6 ; vérifie que la console signale l'échec, puis rétablis 5.

> [!question]- Atelier 21.3 — Séparer règle métier et console (Autonomie et cas limites)
> **À réaliser :** Crée une bibliothèque contenant `Ticket` avec `EstClos` (lecture publique) et `Clore()`. La console crée `INC-21`, ferme le ticket, puis affiche son statut. Dans une autre console de vérification, teste état initial faux, état final vrai et second appel stable.
>
> **Résultat attendu :** Console métier : `INC-21 : True`. Console de vérification : `3 tests réussis`.
>
> > [!tip]- Indice facultatif
> > Réutilise la classe `Ticket` complète du cours, sans recopier la règle métier dans les consoles.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > **Fichier 1 — bibliothèque `Helpdesk.Metier/Ticket.cs` :**
> >
> > ```csharp
> > namespace Helpdesk.Metier;
> >
> > public class Ticket
> > {
> >     public string Reference { get; }
> >     public bool EstClos { get; private set; }
> >     public Ticket(string reference) { Reference = reference; }
> >     public void Clore() { EstClos = true; }
> > }
> > ```
> >
> > **Fichier 2 — `Helpdesk.Console/Program.cs` :**
> >
> > ```csharp
> > using Helpdesk.Metier;
> >
> > Ticket ticket = new Ticket("INC-21");
> > ticket.Clore();
> > Console.WriteLine($"{ticket.Reference} : {ticket.EstClos}");
> > ```
> >
> > **Fichier 3 — `Helpdesk.Verifications/Program.cs` :**
> >
> > ```csharp
> > using Helpdesk.Metier;
> >
> > Ticket ticket = new Ticket("INC-21");
> > Verifier(!ticket.EstClos, "état initial");
> > ticket.Clore();
> > Verifier(ticket.EstClos, "clôture");
> > ticket.Clore();
> > Verifier(ticket.EstClos, "second appel sans effet inverse");
> > Console.WriteLine("3 tests réussis");
> >
> > static void Verifier(bool condition, string scenario)
> > {
> >     if (!condition) throw new InvalidOperationException($"ÉCHEC : {scenario}");
> > }
> > ```
> >
> > Les deux consoles référencent le projet `Helpdesk.Metier` ; chacune possède son **propre** `Program.cs`. Aucune logique métier n'est dupliquée.
> >
> > **Pourquoi cette solution ?** Le même code métier est partagé sans recopier la règle de clôture. Les extraits sont destinés à des fichiers distincts : une bibliothèque et deux consoles. La méthode `Verifier` a été écrite dans l’atelier 21.2.
> >
> > **Vérifications complémentaires :** Fais volontairement échouer une assertion de ta console de vérification et confirme que l'échec est détecté.

## Consolider les acquis

**Contrat de sortie :** je peux refaire un exemple sans le recopier, expliquer les mécanismes utilisés et réussir les tests complémentaires des trois ateliers.

**Projet facultatif débloqué :** [[Projet 11 - Construire une bibliothèque de facturation]].

**Fil rouge à réaliser après ce chapitre :** [[Étape 15 - Tester le coeur métier du Helpdesk]].

## Valider le chapitre

- [ ] J’ai réalisé les trois ateliers, contrôlé leurs résultats et expliqué les cas limites. #suivi-csharp-poo

[[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[Chapitre 20 - Gérer les exceptions et fiabiliser les traitements|← Chapitre précédent]] · Suite : partie 4 — Applications professionnelles (cours séparé).

> [!info] Continuer la formation complète
> Prochain chapitre : [[Chapitre 22 - Lire et écrire des fichiers sans perdre de données]]. Tu peux aussi ouvrir le [[00 - Sommaire général|sommaire général]].
