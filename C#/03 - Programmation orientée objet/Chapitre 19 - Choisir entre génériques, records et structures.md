---
title: "Chapitre 19 — Choisir entre génériques, records et structures"
type: cours
parcours: csharp-poo
ordre: 19
obligatoire: true
tags: [csharp, learning-by-doing, programmation-objet]
---

# Chapitre 19 — Choisir entre génériques, records et structures

> [!info] Dans le parcours
> [[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 3 — C# / .NET 10

**Objectif opérationnel :** Créer des composants réutilisables et choisir entre identité et égalité par valeur.

**Prérequis :** Chapitre 18 : contrats, objets ; partie 2 : `List<T>` et LINQ.

**Méthode :** lis l’explication, exécute la démonstration dans son propre `Program.cs`, puis résous les ateliers avant d’ouvrir les corrigés.

## 1. Ce que signifie le `T` dans `List<T>`

Dans la partie 2, tu as utilisé `List<int>` et `List<string>` : ces deux collections reposent sur une définition **générique** unique. `T` désigne un type qui sera connu au moment de l'utilisation. Le compilateur vérifie alors que tu ne mélanges pas des types incompatibles.

Un générique est utile lorsqu'un comportement est identique pour plusieurs types, sans perdre les vérifications de typage. Il ne faut pas inventer une classe générique si une classe métier spécifique suffit.

## 2. Écrire une petite classe générique

```csharp
Boite<string> texte = new Boite<string>("INC-101");
Boite<int> compteur = new Boite<int>(3);
Console.WriteLine(texte.Valeur);   // INC-101
Console.WriteLine(compteur.Valeur); // 3

class Boite<T>
{
    public T Valeur { get; }
    public Boite(T valeur) { Valeur = valeur; }
}
```

`Boite<T>` déclare un paramètre de type. `new Boite<string>` le remplace par `string` : `Valeur` devient alors une propriété de type `string`. La même définition peut être utilisée pour un entier, une classe ou un `record`.

### Une méthode générique

```csharp
Console.WriteLine(Premier(new[] { 4, 8, 12 }));  // 4
Console.WriteLine(Premier(new[] { "A", "B" })); // A

static T Premier<T>(T[] valeurs)
{
    return valeurs[0];
}
```

Ici le type peut être déduit depuis le tableau fourni. **Limite :** ce code exige une collection non vide. Avant de réutiliser cette méthode, il faudrait traiter explicitement cette situation.

## 3. Classes : identité des objets

Deux objets créés par `new` ont des identités distinctes même si leurs champs sont identiques. Pour une classe ordinaire sans règle d'égalité redéfinie, l'égalité de référence reste la règle par défaut.

```csharp
Ticket a = new Ticket("INC-11");
Ticket b = new Ticket("INC-11");
Ticket c = a;
Console.WriteLine(a == b); // False
Console.WriteLine(a == c); // True

class Ticket
{
    public string Reference { get; }
    public Ticket(string reference) { Reference = reference; }
}
```

Cette identité convient aux objets métier dont on suit l'évolution : deux tickets distincts peuvent porter la même information de départ. La politique d'unicité des références est **une autre règle métier**, à vérifier dans la collection ou lors de la création.

## 4. `record` : comparer des données par valeur

Un `record` est pratique pour représenter une information descriptive : photographie d'un ticket, résultat d'une recherche ou message. Par défaut, un `record` de classe fourni sous forme positionnelle expose des propriétés initialisables et une **égalité par valeur**.

```csharp
TicketResume a = new TicketResume("INC-11", "Ouvert");
TicketResume b = new TicketResume("INC-11", "Ouvert");
Console.WriteLine(a == b); // True
TicketResume clos = a with { Statut = "Clos" };
Console.WriteLine(clos.Statut); // Clos
Console.WriteLine(a.Statut);    // Ouvert

record TicketResume(string Reference, string Statut);
```

`with` crée une nouvelle valeur descriptive à partir de l'ancienne, sans modifier `a`. Le `record` est ici un type référence ; l'égalité porte sur les valeurs de ses membres. Ne le confonds pas avec un ticket métier mutable qui représente une entité suivie dans le temps.

## 5. `struct` : petites valeurs autonomes

Un `struct` est un **type valeur**. Une affectation recopie sa valeur au lieu de partager le même objet, contrairement à une classe. Un `readonly record struct` combine une petite valeur et une égalité par valeur sans état modifiable.

```csharp
Position a = new Position(2, 3);
Position b = a;
b = new Position(8, 3);
Console.WriteLine(a.Ligne); // 2
Console.WriteLine(b.Ligne); // 8
Console.WriteLine(a == new Position(2, 3)); // True

readonly record struct Position(int Ligne, int Colonne);
```

Un exemple de valeur naturelle : coordonnées d'une case de grille, durée exprimée en heures et minutes, somme monétaire accompagnée d'une devise. N'utilise pas un `struct` simplement pour « accélérer » ton programme ; le choix dépend aussi de la taille, de la sémantique et de la fréquence des copies.

## 6. Règle de choix

| Besoin | Point de départ pertinent |
|---|---|
| Ticket dont l'état évolue dans le temps | `class` |
| Résultat descriptif que l'on compare et transporte | `record` |
| Petite valeur autonome | `readonly record struct` |
| Comportement identique pour divers types | Générique `<T>` |

Cette distinction évite des erreurs difficiles : traiter deux objets métier comme « le même ticket » uniquement parce qu'ils ont provisoirement les mêmes champs, ou modifier sans le vouloir un état partagé.

## Ateliers — essaie avant de lire le corrigé

> [!question]- Atelier 19.1 — Créer une enveloppe générique (Pratique guidée)
> **À réaliser :** Déclare une classe `Enveloppe<T>` dont la propriété `Contenu` est initialisée par constructeur. Utilise une enveloppe d'identifiant `int` et une de message `string` ; affiche respectivement 407 et `Urgent`.
>
> **Résultat attendu :** `407`, puis `Urgent`.
>
> > [!tip]- Indice facultatif
> > Le type `T` apparaît dans la propriété et dans le constructeur ; crée deux instanciations de la classe.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > Enveloppe<int> identifiant = new Enveloppe<int>(407);
> > Enveloppe<string> message = new Enveloppe<string>("Urgent");
> > Console.WriteLine(identifiant.Contenu);
> > Console.WriteLine(message.Contenu);
> >
> > class Enveloppe<T>
> > {
> >     public T Contenu { get; }
> >     public Enveloppe(T contenu) { Contenu = contenu; }
> > }
> > ```
> >
> > **Pourquoi cette solution ?** La définition est réutilisée sans conversion fragile. Le compilateur empêche d'assigner un texte à `Enveloppe<int>.Contenu`.
> >
> > **Vérifications complémentaires :** Crée aussi une `Enveloppe<bool>` puis affiche son contenu.

> [!question]- Atelier 19.2 — Comparer deux états descriptifs (Mise en application)
> **À réaliser :** Déclare un `record EtatTicket(string Reference, string Statut)`. Crée deux instances de mêmes valeurs, vérifie leur égalité, puis utilise `with` pour produire une version clôturée sans modifier la première.
>
> **Résultat attendu :** Égalité `True`. Le premier statut reste `Ouvert`, le nouveau vaut `Clos`.
>
> > [!tip]- Indice facultatif
> > L'égalité et `with` sont les mécanismes présentés dans la section sur les records.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > EtatTicket a = new EtatTicket("INC-19", "Ouvert");
> > EtatTicket b = new EtatTicket("INC-19", "Ouvert");
> > EtatTicket ferme = a with { Statut = "Clos" };
> > Console.WriteLine(a == b);
> > Console.WriteLine(a.Statut);
> > Console.WriteLine(ferme.Statut);
> >
> > record EtatTicket(string Reference, string Statut);
> > ```
> >
> > **Pourquoi cette solution ?** Un `record` compare les données déclarées. L'expression `with` construit une autre instance plutôt que d'affecter le statut sur `a`.
> >
> > **Vérifications complémentaires :** Change seulement la référence de `b` : l'égalité doit devenir fausse.

> [!question]- Atelier 19.3 — Choisir une valeur structurée (Autonomie et cas limites)
> **À réaliser :** Déclare `readonly record struct Coordonnees(int Ligne, int Colonne)`. Crée la position (1,2), copie-la, réaffecte la copie à (5,2), puis affiche les deux lignes. Vérifie l'égalité avec une troisième position (1,2).
>
> **Résultat attendu :** Lignes `1`, `5` puis égalité `True`.
>
> > [!tip]- Indice facultatif
> > Pour un `record struct`, affecter une variable à une autre copie la valeur.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > Coordonnees depart = new Coordonnees(1, 2);
> > Coordonnees arrivee = depart;
> > arrivee = new Coordonnees(5, 2);
> > Console.WriteLine(depart.Ligne);
> > Console.WriteLine(arrivee.Ligne);
> > Console.WriteLine(depart == new Coordonnees(1, 2));
> >
> > readonly record struct Coordonnees(int Ligne, int Colonne);
> > ```
> >
> > **Pourquoi cette solution ?** Chaque variable de ce type contient sa propre valeur. La copie n'est pas une deuxième référence vers un objet mutable commun.
> >
> > **Vérifications complémentaires :** Compare `depart` à `(1,3)` : le résultat doit être `False`.

## Consolider les acquis

**Contrat de sortie :** je peux refaire un exemple sans le recopier, expliquer les mécanismes utilisés et réussir les tests complémentaires des trois ateliers.

## Valider le chapitre

- [ ] J’ai réalisé les trois ateliers, contrôlé leurs résultats et expliqué les cas limites. #suivi-csharp-poo

[[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[Chapitre 18 - Définir des contrats avec interfaces et classes abstraites|← Chapitre précédent]] · [[Chapitre 20 - Gérer les exceptions et fiabiliser les traitements|Chapitre suivant →]]
