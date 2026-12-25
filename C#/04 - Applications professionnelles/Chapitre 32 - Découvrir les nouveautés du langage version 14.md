---
title: "Chapitre 32 — Découvrir les nouveautés du langage version 14"
type: cours
parcours: csharp-applications-v1
ordre: 32
obligatoire: true
tags: [csharp, applications-professionnelles, learning-by-doing]
---
# Chapitre 32 — Découvrir les nouveautés du langage version 14

> [!info] Dans le parcours
> [[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 4 — .NET 10 / C# 14

**Objectif concret :** Reconnaître quelques fonctionnalités de C# 14, les utiliser lorsqu’elles simplifient le code et savoir conserver une alternative familière.

**Prérequis :** Chapitres 03, 15–16 : propriétés ; chapitre 20 : validation par exception ; chapitre 21 : namespaces, classes génériques. SDK .NET 10 recommandé.

**Comment travailler :** lis une section, **reproduis le code dans le projet et le fichier indiqués**, compare le résultat, puis tente les ateliers. Un exercice ne nécessite aucune API non expliquée : lorsqu'une petite API complémentaire est fournie dans sa consigne, il faut seulement la réutiliser.

## Cours pas à pas


### 1. Pourquoi une version du langage compte

C# 14 est fourni avec le SDK .NET 10. Les nouveautés n'obligent pas à réécrire un programme qui fonctionne. Avant d'utiliser une syntaxe récente dans une bibliothèque partagée, vérifie la version de langage effectivement utilisée par tous les projets et la machine de compilation.

Les fonctionnalités abordées dans ce chapitre sont limitées à trois exemples pertinents : le mot-clé contextuel `field`, `nameof` sur un type générique ouvert et l'affectation conditionnelle nulle.


### 2. Valider une propriété avec field

Une propriété automatique possède un champ privé géré par le compilateur. À partir de C# 14, le mot-clé **`field`** permet d'accéder à ce champ dans son accesseur, ce qui réduit la quantité de code.

```csharp
Ticket ticket = new("  Problème écran  ");
Console.WriteLine(ticket.Sujet); // Problème écran

public sealed class Ticket
{
    public Ticket(string sujet) { Sujet = sujet; }
    public string Sujet
    {
        get => field;
        set => field = string.IsNullOrWhiteSpace(value)
            ? throw new ArgumentException("Sujet obligatoire")
            : value.Trim();
    }
}
```

En C# antérieur, la même logique nécessite un champ privé déclaré explicitement. `field` est **contextuel** ; évite de créer toi-même un membre nommé `field` dans la même classe, ce qui rendrait le code ambigu.


### 3. nameof générique et affectation conditionnelle

`nameof` renvoie un nom de symbole **à la compilation**, utile pour les messages et diagnostics. Avec C# 14, il prend également en charge les types génériques ouverts :

```csharp
Console.WriteLine(nameof(List<>)); // List
```

Une affectation conditionnelle nulle permet d'écrire une propriété **uniquement si la référence existe** :

```csharp
Ticket? ticket = null;
ticket?.Sujet = "Panne réseau"; // aucun effet : ticket est null

ticket = new Ticket("Clavier");
ticket?.Sujet = "Écran";
Console.WriteLine(ticket.Sujet); // Écran
```

`Ticket` est la classe complète de la section précédente. Si une référence `null` indique une erreur, préfère une vérification explicite ou une exception : `?.` ne doit pas cacher un défaut métier.

D'autres nouveautés comme les membres d'extension existent, mais elles ne sont pas nécessaires aux trois ateliers. La documentation officielle les détaille en ressources.


## Ateliers — travailler avant de découvrir les corrigés

Chaque atelier possède un résultat contrôlable. Les solutions sont repliées pour laisser le temps de chercher. L'indice ne constitue pas une obligation de le lire.


> [!question]- Atelier 32.1 — Nettoyer le sujet dans une propriété
> **Consigne :** Écris une classe `Demande` avec propriété `Sujet` fondée sur `field`, qui refuse les chaînes blanches et supprime les espaces de bord.
>
> **Résultat attendu :** ` new Demande("  Test ")` affiche `Test`; une chaîne vide est refusée.
>
> > [!tip]- Indice facultatif
> > Reprends l’accesseur `set` et le constructeur de `Ticket`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > Demande d = new("  Test  ");
> > Console.WriteLine(d.Sujet); // Test
> > public sealed class Demande
> > {
> >     public Demande(string sujet) { Sujet = sujet; }
> >     public string Sujet
> >     {
> >         get => field;
> >         set => field = string.IsNullOrWhiteSpace(value)
> >             ? throw new ArgumentException("Sujet vide") : value.Trim();
> >     }
> > }
> > ```
> >
> > **Pourquoi :** Le compilateur gère le champ et la validation est centralisée dans le setter.
> >
> > **Tests complémentaires :** Teste `"  "`, puis un titre avec accents.
>


> [!question]- Atelier 32.2 — Nommer un type générique
> **Consigne :** Affiche le nom de `Dictionary<,>` avec `nameof`. Compare-le à un texte saisi à la main.
>
> **Résultat attendu :** La console affiche `Dictionary`.
>
> > [!tip]- Indice facultatif
> > Reprends l’exemple `nameof(List<>)`, avec deux paramètres génériques cette fois.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > Console.WriteLine(nameof(Dictionary<,>)); // Dictionary
> > ```
> >
> > **Pourquoi :** Le nom est vérifié par le compilateur, contrairement à une chaîne de caractères écrite manuellement.
> >
> > **Tests complémentaires :** Change le type en `List<>` et vérifie le résultat.
>


> [!question]- Atelier 32.3 — Mettre à jour seulement si l’objet existe
> **Consigne :** Crée une référence `Demande?` nulle, utilise l’affectation conditionnelle pour tenter une mise à jour, puis crée l’objet et modifie son sujet.
>
> **Résultat attendu :** Pas d’exception au premier appel ; la seconde modification produit `Réparé`.
>
> > [!tip]- Indice facultatif
> > Utilise `?.Sujet = ...` avec la classe de l’atelier 32.1.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > Demande? demande = null;
> > demande?.Sujet = "Ignoré";
> > demande = new Demande("Créé");
> > demande?.Sujet = "Réparé";
> > Console.WriteLine(demande.Sujet); // Réparé
> > // Classe Demande identique à l’atelier 32.1.
> > ```
> >
> > **Pourquoi :** Une référence absente ne provoque pas de déréférencement ; si elle est présente, la validation du setter s’applique.
> >
> > **Tests complémentaires :** Essaie une chaîne vide sur l’objet existant : la validation doit toujours rejeter.
>


## Bilan et prochaine étape

**Tu dois savoir :** Reconnaître quelques fonctionnalités de C# 14, les utiliser lorsqu’elles simplifient le code et savoir conserver une alternative familière.

**Pour vérifier ta maîtrise :** refais au moins un exercice sans regarder la solution, explique chaque nouvelle API de ce chapitre et confirme les cas limites. Ne coche la validation qu'après cette vérification.

**Transition :** Le parcours C# est complet. Réalise le projet final, puis reprends les parties où des vérifications ou des cas limites restent difficiles.

- [ ] J'ai réalisé les trois ateliers, expliqué les solutions et vérifié les cas limites. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]


**Précédent :** [[Chapitre 31 - Compiler, tester, publier et distribuer une application]]

**Après ce chapitre :** [[Projet final - Gestionnaire de tickets Helpdesk|Projet final]]
