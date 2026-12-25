---
title: "Chapitre 15 — Créer des classes et manipuler des objets"
type: cours
parcours: csharp-poo
ordre: 15
obligatoire: true
tags: [csharp, learning-by-doing, programmation-objet]
---

# Chapitre 15 — Créer des classes et manipuler des objets

> [!info] Dans le parcours
> [[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 3 — C# / .NET 10

**Objectif opérationnel :** Regrouper dans une classe les informations et les actions d’un ticket, puis créer plusieurs instances indépendantes.

**Prérequis :** Chapitre 14 : méthodes, conditions, listes et parcours.

**Méthode :** lis l’explication, exécute la démonstration dans son propre `Program.cs`, puis résous les ateliers avant d’ouvrir les corrigés.

## 1. Pourquoi passer des listes aux objets ?

À la fin de la partie 2, tu pouvais associer des références, des priorités et des durées avec des collections. Le problème apparaît quand plusieurs informations décrivent **le même ticket** : si tu conserves trois listes parallèles, supprimer un élément d'une seule liste désynchronise toutes les données.

Une **classe** est un modèle qui décrit ce qu'un objet contient et ce qu'il sait faire. Une **instance** est un objet concret créé à partir de ce modèle. Deux tickets peuvent utiliser la même classe tout en gardant des valeurs différentes.

Dans ce premier chapitre, nous utilisons volontairement des *champs publics* pour comprendre le mécanisme ; le chapitre 16 expliquera pourquoi il faut ensuite les protéger.

## 2. Déclarer une classe et créer deux instances

Copie **tout le bloc** dans `Program.cs` d'une application console. En C# avec instructions de premier niveau, les définitions de classes viennent **après** les instructions exécutées directement.

```csharp
Ticket premier = new Ticket();
premier.Reference = "INC-201";
premier.DureeMinutes = 30;

Ticket second = new Ticket();
second.Reference = "INC-202";
second.DureeMinutes = 15;

Console.WriteLine(premier.Reference); // INC-201
Console.WriteLine(second.DureeMinutes); // 15

class Ticket
{
    public string Reference = "";
    public int DureeMinutes;
}
```

- `class Ticket` définit le modèle. Par convention, le nom d'un type commence par une majuscule.
- `new Ticket()` crée un objet distinct. Les parenthèses appellent ici le constructeur sans paramètre fourni automatiquement.
- `premier.Reference` lit ou modifie le champ de l'objet `premier`. Le point `.` sélectionne un membre.
- Le mot `public` autorise le code extérieur à accéder à ce membre. Cette liberté peut être dangereuse : on pourrait attribuer une durée négative.

**À tester :** modifie uniquement `premier.DureeMinutes` ; la durée de `second` ne doit pas changer.

## 3. Ajouter une méthode d'instance

Un objet ne sert pas uniquement à stocker des données. Il peut aussi exposer un comportement qui utilise ses propres informations.

```csharp
Ticket ticket = new Ticket();
ticket.Reference = "INC-301";
ticket.DureeMinutes = 40;
ticket.AfficherResume(); // INC-301 : 40 min

class Ticket
{
    public string Reference = "";
    public int DureeMinutes;

    public void AfficherResume()
    {
        Console.WriteLine($"{Reference} : {DureeMinutes} min");
    }
}
```

La méthode `AfficherResume` agit sur **l'instance sur laquelle elle est appelée**. Elle n'a pas besoin que l'on lui repasse `Reference` ou `DureeMinutes`. `void` signifie qu'elle ne renvoie pas de valeur.

### Une méthode qui renvoie un résultat

```csharp
Ticket ticket = new Ticket();
ticket.DureeMinutes = 45;
Console.WriteLine(ticket.EstLong()); // True

class Ticket
{
    public int DureeMinutes;
    public bool EstLong()
    {
        return DureeMinutes >= 40;
    }
}
```

`bool` est le type du résultat, et `return` renvoie la réponse. Nous réutilisons ici les comparaisons du chapitre 05 et les méthodes du chapitre 07.

## 4. Objets, références et listes

Une variable d'un type `class` contient une **référence vers un objet**, et non une copie indépendante de tous ses champs.

```csharp
Ticket a = new Ticket();
a.Reference = "INC-401";
Ticket b = a;
b.Reference = "INC-402";
Console.WriteLine(a.Reference); // INC-402

class Ticket { public string Reference = ""; }
```

`a` et `b` désignent le même objet. En revanche, deux appels distincts à `new Ticket()` créent deux objets. Une `List<Ticket>` (notion vue au chapitre 11) peut stocker plusieurs références vers de tels objets.

```csharp
List<Ticket> tickets = new();
tickets.Add(new Ticket { Reference = "INC-501" });
tickets.Add(new Ticket { Reference = "INC-502" });
foreach (Ticket ticket in tickets)
    Console.WriteLine(ticket.Reference);

class Ticket { public string Reference = ""; }
```

La forme `new Ticket { Reference = ... }` est un **initialiseur d'objet** : elle crée l'objet et affecte ses champs dans la même expression. Elle ne contourne pas les règles d'accès ; le champ doit être accessible.

## 5. Quand une classe est-elle utile ?

Une classe est pertinente lorsque plusieurs informations et opérations décrivent une même entité (ticket, intervention, équipement). Évite de créer une classe différente pour chaque ligne de code. L'objectif est de rassembler ce qui appartient au même concept, pas d'ajouter des fichiers pour la forme.

> [!warning] Limite volontaire
> Nous avons choisi des champs publics pour observer le fonctionnement des instances. Ils laissent entrer n'importe quelle valeur. Au chapitre suivant, nous remplacerons ces champs par une **interface contrôlée** (constructeurs, propriétés, méthodes de validation).

## Ateliers — essaie avant de lire le corrigé

> [!question]- Atelier 15.1 — Créer deux équipements distincts (Pratique guidée)
> **À réaliser :** Crée une classe `Equipement` avec les champs publics `Reference` (texte) et `EstDisponible` (booléen). Construis deux objets : `PC-01` disponible et `PC-02` indisponible. Affiche leurs références et disponibilités, puis modifie uniquement le second.
>
> **Résultat attendu :** Avant modification : `PC-01 : True` puis `PC-02 : False`. Après modification : `PC-01 : True` puis `PC-02 : True`.
>
> > [!tip]- Indice facultatif
> > Déclare la classe **après** les instructions de premier niveau ; instancie deux fois avec `new`.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > Equipement pc1 = new Equipement();
> > pc1.Reference = "PC-01";
> > pc1.EstDisponible = true;
> > Equipement pc2 = new Equipement();
> > pc2.Reference = "PC-02";
> > pc2.EstDisponible = false;
> > Console.WriteLine($"{pc1.Reference} : {pc1.EstDisponible}");
> > Console.WriteLine($"{pc2.Reference} : {pc2.EstDisponible}");
> > pc2.EstDisponible = true;
> > Console.WriteLine($"{pc1.Reference} : {pc1.EstDisponible}");
> > Console.WriteLine($"{pc2.Reference} : {pc2.EstDisponible}");
> >
> > class Equipement
> > {
> >     public string Reference = "";
> >     public bool EstDisponible;
> > }
> > ```
> >
> > **Pourquoi cette solution ?** Chaque appel à `new` construit un équipement distinct. Modifier `pc2` n'affecte pas `pc1`.
> >
> > **Vérifications complémentaires :** Teste aussi deux objets avec la même référence : leurs identités restent distinctes.

> [!question]- Atelier 15.2 — Mettre le résumé dans l’objet (Mise en application)
> **À réaliser :** Crée une classe `Intervention` avec `Reference`, `DureeMinutes` et une méthode `AfficherResume()` qui écrit « référence : durée min ». Instancie une intervention de 35 minutes et appelle sa méthode.
>
> **Résultat attendu :** `INC-501 : 35 min`.
>
> > [!tip]- Indice facultatif
> > La méthode lit directement les champs de son instance, sans paramètres supplémentaires.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > Intervention item = new Intervention();
> > item.Reference = "INC-501";
> > item.DureeMinutes = 35;
> > item.AfficherResume();
> >
> > class Intervention
> > {
> >     public string Reference = "";
> >     public int DureeMinutes;
> >     public void AfficherResume()
> >     {
> >         Console.WriteLine($"{Reference} : {DureeMinutes} min");
> >     }
> > }
> > ```
> >
> > **Pourquoi cette solution ?** Le comportement est défini une seule fois dans la classe et fonctionne pour tous les objets créés.
> >
> > **Vérifications complémentaires :** Ajoute une seconde intervention de 10 minutes : chaque résumé doit conserver ses propres valeurs.

> [!question]- Atelier 15.3 — Gérer trois tickets en mémoire (Autonomie et cas limites)
> **À réaliser :** Crée une classe `Ticket` avec `Reference`, `Urgent` et la méthode `Etiquette()` renvoyant `URGENT` ou `NORMAL`. Stocke trois objets dans une `List<Ticket>` : deux urgents et un normal. Affiche la référence et l’étiquette de chacun, puis compte les urgents avec une boucle.
>
> **Résultat attendu :** Trois lignes d'affichage et `Urgents : 2`.
>
> > [!tip]- Indice facultatif
> > Réutilise `List<T>` et `foreach` de la partie 2. Incrémente un compteur si `Urgent` est vrai.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > List<Ticket> tickets = new()
> > {
> >     new Ticket { Reference = "INC-1", Urgent = true },
> >     new Ticket { Reference = "INC-2", Urgent = false },
> >     new Ticket { Reference = "INC-3", Urgent = true }
> > };
> > int urgents = 0;
> > foreach (Ticket ticket in tickets)
> > {
> >     Console.WriteLine($"{ticket.Reference} : {ticket.Etiquette()}");
> >     if (ticket.Urgent) urgents++;
> > }
> > Console.WriteLine($"Urgents : {urgents}");
> >
> > class Ticket
> > {
> >     public string Reference = "";
> >     public bool Urgent;
> >     public string Etiquette()
> >     {
> >         if (Urgent) return "URGENT";
> >         return "NORMAL";
> >     }
> > }
> > ```
> >
> > **Pourquoi cette solution ?** L’objet associe données et comportement. Le comptage parcourt des références d'objets comme les autres collections étudiées.
> >
> > **Vérifications complémentaires :** Teste une liste vide : le nombre d'urgents doit être 0.

## Consolider les acquis

**Contrat de sortie :** je peux refaire un exemple sans le recopier, expliquer les mécanismes utilisés et réussir les tests complémentaires des trois ateliers.

**Projet facultatif débloqué :** [[Projet 08 - Modéliser un parc informatique]].

**Fil rouge à réaliser après ce chapitre :** [[Étape 11 - Créer les premiers objets Ticket]].

## Valider le chapitre

- [ ] J’ai réalisé les trois ateliers, contrôlé leurs résultats et expliqué les cas limites. #suivi-csharp-poo

[[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[Étape 10 - Vérifier les recherches et préparer la suite orientée objet|Étape 10]] (partie 2) · [[Chapitre 16 - Encapsuler les données avec propriétés et constructeurs|Chapitre suivant →]]
