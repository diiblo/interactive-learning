---
title: "Chapitre 17 — Comprendre l’héritage et le polymorphisme"
type: cours
parcours: csharp-poo
ordre: 17
obligatoire: true
tags: [csharp, learning-by-doing, programmation-objet]
---

# Chapitre 17 — Comprendre l’héritage et le polymorphisme

> [!info] Dans le parcours
> [[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 3 — C# / .NET 10

**Objectif opérationnel :** Distinguer héritage, spécialisation et polymorphisme avec un cas d’usage justifié.

**Prérequis :** Chapitre 16 : propriétés et constructeurs.

**Méthode :** lis l’explication, exécute la démonstration dans son propre `Program.cs`, puis résous les ateliers avant d’ouvrir les corrigés.

## 1. Spécialisation : le lien « est une sorte de »

Le Helpdesk gère des interventions sur site et à distance. Elles partagent une référence et une durée, mais leur coût peut dépendre de règles différentes. L'**héritage** permet à une classe dérivée de réutiliser les membres accessibles d'une classe de base et de préciser ce qui la distingue.

N'utilise pas l'héritage simplement parce que deux classes possèdent un champ `Nom` : il faut une relation réelle de spécialisation et un contrat commun raisonnable.

## 2. Une classe de base et une classe dérivée

```csharp
InterventionSurSite intervention = new InterventionSurSite();
intervention.Reference = "INT-12";
intervention.Kilometres = 8;
Console.WriteLine(intervention.Reference); // INT-12
Console.WriteLine(intervention.Kilometres); // 8

class Intervention
{
    public string Reference { get; set; } = "";
}

class InterventionSurSite : Intervention
{
    public int Kilometres { get; set; }
}
```

La syntaxe `: Intervention` déclare que `InterventionSurSite` **dérive** d'`Intervention`. Elle hérite de sa propriété `Reference`. Nous utilisons ici des propriétés librement modifiables pour concentrer l'exemple sur l'héritage, mais les principes d'encapsulation du chapitre 16 restent valables dans le projet.

## 3. La différence entre remplacer et masquer

Une classe de base peut déclarer une méthode `virtual`, qu'une classe dérivée réimplémente avec `override` : c'est du **polymorphisme**.

```csharp
List<Intervention> interventions = new()
{
    new Intervention(),
    new InterventionSurSite()
};
foreach (Intervention intervention in interventions)
    Console.WriteLine(intervention.TypeDeplacement());
// Aucun déplacement
// Déplacement sur site

class Intervention
{
    public virtual string TypeDeplacement() => "Aucun déplacement";
}
class InterventionSurSite : Intervention
{
    public override string TypeDeplacement() => "Déplacement sur site";
}
```

Même si la variable du `foreach` est de type `Intervention`, la méthode exécutée dépend du **type réel de l'objet**. Le mot `override` n'est pas décoratif : sans méthode virtuelle correspondante, il provoque une erreur de compilation. `new` utilisé pour *masquer* un membre n'offre pas le même comportement ; nous ne l'emploierons pas ici.

## 4. Initialiser la partie commune avec `base`

Le constructeur de la classe de base n'est pas automatiquement réutilisé. Une classe dérivée peut l'appeler explicitement.

```csharp
InterventionSurSite intervention = new InterventionSurSite("INT-15", 10);
Console.WriteLine(intervention.Cout()); // 30

class Intervention
{
    public string Reference { get; }
    protected decimal Tarif { get; }
    public Intervention(string reference, decimal tarif)
    {
        Reference = reference;
        Tarif = tarif;
    }
    public virtual decimal Cout() => Tarif;
}
class InterventionSurSite : Intervention
{
    public int Kilometres { get; }
    public InterventionSurSite(string reference, int kilometres)
        : base(reference, 20m)
    {
        Kilometres = kilometres;
    }
    public override decimal Cout() => Tarif + Kilometres * 1m;
}
```

`base(reference, 20m)` appelle le constructeur parent. `protected` rend `Tarif` accessible aux classes dérivées, mais pas à tout le monde. Le suffixe `m` désigne un littéral `decimal`, adapté aux tarifs.

**Attention à l'invariant :** dans ce premier exemple, une distance négative reste possible. Pour une vraie application, la validation du chapitre 16 devra également être appliquée au type dérivé.

## 5. Le polymorphisme évite les grandes suites de tests de types

Une méthode de facturation peut recevoir une `Intervention` et appeler `Cout()` sans avoir besoin de vérifier « est-ce sur site ? est-ce à distance ? ». Chaque classe assume son calcul. Cette capacité devient utile quand la collection mélange plusieurs spécialisations.

```csharp
List<Intervention> interventions = new()
{
    new InterventionDistance(),
    new InterventionSurSite()
};
foreach (Intervention intervention in interventions)
    Console.WriteLine(intervention.Cout());
// 15
// 20

class Intervention { public virtual decimal Cout() => 0m; }
class InterventionDistance : Intervention { public override decimal Cout() => 15m; }
class InterventionSurSite : Intervention { public override decimal Cout() => 20m; }
```

Ce dernier exemple isole le mécanisme de dispatch. Dans une application complète, nous éviterons une classe de base qui accepte un coût arbitraire de zéro : le chapitre 18 présentera précisément les **classes abstraites** pour imposer un calcul aux dérivées.

## 6. À quel moment ne pas hériter ?

Un ticket **possède** un client : ce n'est pas « une sorte de client ». Dans ce cas, privilégie une propriété contenant un objet `Client` : c'est une relation de **composition**. Hérite lorsqu'un objet dérivé doit réellement pouvoir être utilisé partout où son parent est attendu, sans surprise pour le code appelant.

## Ateliers — essaie avant de lire le corrigé

> [!question]- Atelier 17.1 — Spécialiser des incidents (Pratique guidée)
> **À réaliser :** Crée `Incident` avec une méthode virtuelle `Etiquette()` renvoyant `STANDARD`. Ajoute `IncidentCritique` qui la redéfinit pour renvoyer `CRITIQUE`. Insère les deux objets dans `List<Incident>` et affiche leurs étiquettes.
>
> **Résultat attendu :** `STANDARD`, puis `CRITIQUE`.
>
> > [!tip]- Indice facultatif
> > La signature de la méthode doit être identique ; utilise `virtual` dans la base et `override` dans la dérivée.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > List<Incident> incidents = new() { new Incident(), new IncidentCritique() };
> > foreach (Incident incident in incidents)
> >     Console.WriteLine(incident.Etiquette());
> >
> > class Incident
> > {
> >     public virtual string Etiquette() => "STANDARD";
> > }
> > class IncidentCritique : Incident
> > {
> >     public override string Etiquette() => "CRITIQUE";
> > }
> > ```
> >
> > **Pourquoi cette solution ?** Le type statique de la variable de boucle reste `Incident`, mais l'appel atteint la bonne version de la méthode.
> >
> > **Vérifications complémentaires :** Inverse l’ordre des objets : les résultats doivent suivre l'ordre de la liste.

> [!question]- Atelier 17.2 — Réutiliser un constructeur parent (Mise en application)
> **À réaliser :** Déclare `Prestation` avec une propriété `Code` initialisée dans son constructeur. Crée `PrestationSurSite` qui appelle ce constructeur avec `base(code)` et possède aussi `Zone`. Instancie une prestation `P-22`, zone `Nord` ; affiche ces deux propriétés.
>
> **Résultat attendu :** `P-22 / Nord`.
>
> > [!tip]- Indice facultatif
> > Utilise `: Prestation` sur la dérivée et `: base(code)` sur son constructeur.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > PrestationSurSite prestation = new PrestationSurSite("P-22", "Nord");
> > Console.WriteLine($"{prestation.Code} / {prestation.Zone}");
> >
> > class Prestation
> > {
> >     public string Code { get; }
> >     public Prestation(string code) { Code = code; }
> > }
> > class PrestationSurSite : Prestation
> > {
> >     public string Zone { get; }
> >     public PrestationSurSite(string code, string zone) : base(code)
> >     {
> >         Zone = zone;
> >     }
> > }
> > ```
> >
> > **Pourquoi cette solution ?** La classe dérivée délègue la construction de la partie commune à la base, puis initialise sa propre donnée.
> >
> > **Vérifications complémentaires :** Crée deux prestations avec des zones différentes et vérifie leurs indépendances.

> [!question]- Atelier 17.3 — Calculer des tarifs polymorphes (Autonomie et cas limites)
> **À réaliser :** Écris une base `Forfait` avec `Cout()` virtuel qui renvoie `10m`. `ForfaitUrgent` renvoie `25m`, et `ForfaitWeekend` renvoie `30m`. Dans une liste contenant un objet de chaque type, calcule le total sans tester les types concrets.
>
> **Résultat attendu :** Coûts `10`, `25`, `30` ; total `65`.
>
> > [!tip]- Indice facultatif
> > Additionne `forfait.Cout()` dans un `foreach (Forfait forfait in forfaits)`.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > List<Forfait> forfaits = new()
> > {
> >     new Forfait(), new ForfaitUrgent(), new ForfaitWeekend()
> > };
> > decimal total = 0m;
> > foreach (Forfait forfait in forfaits)
> > {
> >     decimal montant = forfait.Cout();
> >     Console.WriteLine(montant);
> >     total += montant;
> > }
> > Console.WriteLine($"Total : {total}");
> >
> > class Forfait { public virtual decimal Cout() => 10m; }
> > class ForfaitUrgent : Forfait { public override decimal Cout() => 25m; }
> > class ForfaitWeekend : Forfait { public override decimal Cout() => 30m; }
> > ```
> >
> > **Pourquoi cette solution ?** La boucle ne connaît que le contrat de la base. Ajouter une nouvelle spécialisation ne demande pas de modifier la boucle.
> >
> > **Vérifications complémentaires :** Teste une liste vide : le total doit être zéro.

## Consolider les acquis

**Contrat de sortie :** je peux refaire un exemple sans le recopier, expliquer les mécanismes utilisés et réussir les tests complémentaires des trois ateliers.

**Fil rouge à réaliser après ce chapitre :** [[Étape 13 - Spécialiser les interventions]].

## Valider le chapitre

- [ ] J’ai réalisé les trois ateliers, contrôlé leurs résultats et expliqué les cas limites. #suivi-csharp-poo

[[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[Chapitre 16 - Encapsuler les données avec propriétés et constructeurs|← Chapitre précédent]] · [[Chapitre 18 - Définir des contrats avec interfaces et classes abstraites|Chapitre suivant →]]
