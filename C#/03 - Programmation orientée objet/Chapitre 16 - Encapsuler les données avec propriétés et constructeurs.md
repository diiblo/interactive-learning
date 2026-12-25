---
title: "Chapitre 16 — Encapsuler les données avec propriétés et constructeurs"
type: cours
parcours: csharp-poo
ordre: 16
obligatoire: true
tags: [csharp, learning-by-doing, programmation-objet]
---

# Chapitre 16 — Encapsuler les données avec propriétés et constructeurs

> [!info] Dans le parcours
> [[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 3 — C# / .NET 10

**Objectif opérationnel :** Faire respecter des invariants de métier et empêcher les modifications incohérentes.

**Prérequis :** Chapitre 15 : classes, objets, méthodes et références.

**Méthode :** lis l’explication, exécute la démonstration dans son propre `Program.cs`, puis résous les ateliers avant d’ouvrir les corrigés.

## 1. Le problème des données modifiables librement

Avec un champ public, n'importe quel code peut écrire `ticket.DureeMinutes = -100`. La classe n'impose aucune règle. L'**encapsulation** consiste à garder un contrôle sur les informations et les opérations exposées : les utilisateurs de l'objet connaissent **ce qu'ils peuvent faire**, sans dépendre de ses détails internes.

Ici, l'invariant métier est simple : une durée ne doit jamais être négative et une référence doit être renseignée.

## 2. Construire un objet dans un état valide

Un **constructeur** porte le nom de la classe et ne déclare aucun type de retour. Il s'exécute au moment de `new`. Les paramètres permettent de fournir les données nécessaires dès la création.

```csharp
Ticket ticket = new Ticket("INC-301", 20);
Console.WriteLine(ticket.Reference); // INC-301
Console.WriteLine(ticket.DureeMinutes); // 20

class Ticket
{
    public string Reference { get; }
    public int DureeMinutes { get; private set; }

    public Ticket(string reference, int dureeMinutes)
    {
        Reference = reference;
        DureeMinutes = dureeMinutes;
    }
}
```

- `Reference { get; }` est une **propriété en lecture seule** après la construction ; le constructeur peut l'initialiser.
- `DureeMinutes { get; private set; }` est consultable à l'extérieur mais son affectation est limitée à la classe.
- `new Ticket("INC-301", 20)` appelle le constructeur avec deux arguments.
- Dans ce premier exemple, l'initialisation fonctionne, mais les valeurs ne sont **pas encore contrôlées**.

## 3. Contrôler une modification avec une méthode

Nous n'utilisons pas encore `throw` : la gestion des exceptions sera détaillée au chapitre 20. Une opération qui peut être refusée dans le cadre normal du métier peut simplement renvoyer un booléen.

```csharp
Ticket ticket = new Ticket("INC-301", 20);
Console.WriteLine(ticket.DefinirDuree(-5)); // False
Console.WriteLine(ticket.DureeMinutes);     // 20
Console.WriteLine(ticket.DefinirDuree(45)); // True
Console.WriteLine(ticket.DureeMinutes);     // 45

class Ticket
{
    public string Reference { get; }
    public int DureeMinutes { get; private set; }

    public Ticket(string reference, int dureeInitiale)
    {
        Reference = reference;
        DureeMinutes = 0;
        DefinirDuree(dureeInitiale);
    }

    public bool DefinirDuree(int minutes)
    {
        if (minutes < 0) return false;
        DureeMinutes = minutes;
        return true;
    }
}
```

L'opération invalide laisse l'objet inchangé. Attention : le constructeur ci-dessus accepte silencieusement une durée initiale négative en la remplaçant par zéro. **Ce comportement serait insuffisant pour une application sérieuse**. Nous allons donc distinguer création et modification.

## 4. Fabriquer un objet uniquement si les données sont valides

Une **méthode de fabrication** peut renvoyer un objet ou `null` selon la validité des arguments. Le constructeur peut rester privé : aucun appel extérieur ne peut contourner cette règle.

```csharp
Ticket? mauvais = Ticket.Creer("", -4);
Ticket? bon = Ticket.Creer("INC-302", 15);
Console.WriteLine(mauvais is null); // True
Console.WriteLine(bon?.DureeMinutes); // 15

class Ticket
{
    public string Reference { get; }
    public int DureeMinutes { get; private set; }

    private Ticket(string reference, int minutes)
    {
        Reference = reference;
        DureeMinutes = minutes;
    }

    public static Ticket? Creer(string reference, int minutes)
    {
        if (string.IsNullOrWhiteSpace(reference) || minutes < 0)
            return null;
        return new Ticket(reference, minutes);
    }

    public bool DefinirDuree(int minutes)
    {
        if (minutes < 0) return false;
        DureeMinutes = minutes;
        return true;
    }
}
```

`static` signifie ici que la fabrique appartient **à la classe**, pas à un objet existant : `Ticket.Creer(...)`. Le `?` après `Ticket` permet de représenter l'absence d'objet ; `?.` accède à un membre **uniquement si** l'objet existe. `is null` vérifie explicitement ce cas.

Cette forme ne remplace pas systématiquement les constructeurs publics. Elle est utile lorsque la création est susceptible d'échouer pour une raison métier **prévue**.

## 5. Comprendre `this` et l'état interne

Dans une méthode, `this` désigne **l'instance courante**. Il est pratique quand le paramètre porte le même nom que la propriété, par exemple `this.Reference = reference;`. On peut également utiliser un champ privé (`private int _duree;`) et une propriété calculée, mais cela n'est pas nécessaire si une propriété automatique privée suffit.

```csharp
class Compteur
{
    private int _valeur;
    public int Valeur => _valeur;
    public void Incrementer() { _valeur++; }
}
```

**À retenir :** une propriété décrit ce qu'on peut observer ; une méthode métier décrit une opération autorisée. Un setter public n'est pas obligatoire. Les invariants déterminent l'API, et non l'inverse.

## Ateliers — essaie avant de lire le corrigé

> [!question]- Atelier 16.1 — Empêcher un solde négatif (Pratique guidée)
> **À réaliser :** Crée une classe `Credit` avec un constructeur recevant un solde initial, une propriété `Solde` lisible publiquement et une méthode `Debiter(int montant)` qui renvoie `false` si le montant est négatif ou supérieur au solde. Pars d’un crédit de 100, essaie de débiter 120 puis 30.
>
> **Résultat attendu :** `False`, `True`, `70`. Le débit refusé ne modifie rien.
>
> > [!tip]- Indice facultatif
> > Propriété `get; private set;` ; la comparaison doit être effectuée avant toute affectation.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > Credit credit = new Credit(100);
> > Console.WriteLine(credit.Debiter(120));
> > Console.WriteLine(credit.Debiter(30));
> > Console.WriteLine(credit.Solde);
> >
> > class Credit
> > {
> >     public int Solde { get; private set; }
> >     public Credit(int soldeInitial)
> >     {
> >         if (soldeInitial < 0) Solde = 0;
> >         else Solde = soldeInitial;
> >     }
> >     public bool Debiter(int montant)
> >     {
> >         if (montant < 0 || montant > Solde) return false;
> >         Solde -= montant;
> >         return true;
> >     }
> > }
> > ```
> >
> > **Pourquoi cette solution ?** Le test intervient avant la modification. Le constructeur applique ici une règle explicite : un solde initial négatif devient zéro. La fabrique vue au cours conviendrait si l'on devait refuser cette création.
> >
> > **Vérifications complémentaires :** Débiter exactement 70 (réussite), puis 1 (échec).

> [!question]- Atelier 16.2 — Rendre une référence immuable (Mise en application)
> **À réaliser :** Crée un `Ticket` dont la référence est fournie au constructeur et ne peut plus être modifiée depuis `Program.cs`. Ajoute une propriété `EstClos` et une méthode `Clore()` ; un second appel ne doit pas rouvrir le ticket.
>
> **Résultat attendu :** Avant fermeture : `False`. Après deux fermetures : `True`.
>
> > [!tip]- Indice facultatif
> > Propriété `{ get; }` pour la référence et `{ get; private set; }` pour le statut.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > Ticket ticket = new Ticket("INC-451");
> > Console.WriteLine(ticket.EstClos);
> > ticket.Clore();
> > ticket.Clore();
> > Console.WriteLine(ticket.EstClos);
> >
> > class Ticket
> > {
> >     public string Reference { get; }
> >     public bool EstClos { get; private set; }
> >     public Ticket(string reference) { Reference = reference; }
> >     public void Clore() { EstClos = true; }
> > }
> > ```
> >
> > **Pourquoi cette solution ?** Le code extérieur ne peut pas affecter les propriétés sans setter public. `Clore` exprime l’intention métier et est idempotent : plusieurs appels donnent le même état fermé.
> >
> > **Vérifications complémentaires :** Essaie la ligne `ticket.Reference = "INC-X";` : elle doit être refusée par le compilateur (retire-la ensuite).

> [!question]- Atelier 16.3 — Refuser la création d’un ticket invalide (Autonomie et cas limites)
> **À réaliser :** Mets en place `Ticket.Creer(reference, minutes)` retournant `Ticket?`. La référence ne doit pas être vide et les minutes doivent être positives ou nulles. Teste `("", 2)`, `("INC-600", -1)` et `("INC-600", 0)`.
>
> **Résultat attendu :** Les deux premiers appels renvoient `null`, le dernier renvoie un objet valide avec durée zéro.
>
> > [!tip]- Indice facultatif
> > Utilise un constructeur privé et une fabrique `static`. Teste l’absence avant d’accéder à la durée.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > Console.WriteLine(Ticket.Creer("", 2) is null);
> > Console.WriteLine(Ticket.Creer("INC-600", -1) is null);
> > Ticket? valide = Ticket.Creer("INC-600", 0);
> > Console.WriteLine(valide?.DureeMinutes);
> >
> > class Ticket
> > {
> >     public string Reference { get; }
> >     public int DureeMinutes { get; }
> >     private Ticket(string reference, int minutes)
> >     {
> >         Reference = reference;
> >         DureeMinutes = minutes;
> >     }
> >     public static Ticket? Creer(string reference, int minutes)
> >     {
> >         if (string.IsNullOrWhiteSpace(reference) || minutes < 0)
> >             return null;
> >         return new Ticket(reference, minutes);
> >     }
> > }
> > ```
> >
> > **Pourquoi cette solution ?** Le constructeur privé est inaccessible au client ; la fabrique est le passage obligé de la validation. Le zéro est autorisé, car une durée nulle n'est pas négative.
> >
> > **Vérifications complémentaires :** Teste une référence composée d'espaces et une durée de 999.

## Consolider les acquis

**Contrat de sortie :** je peux refaire un exemple sans le recopier, expliquer les mécanismes utilisés et réussir les tests complémentaires des trois ateliers.

**Projet facultatif débloqué :** [[Projet 09 - Protéger un portefeuille de crédits]].

**Fil rouge à réaliser après ce chapitre :** [[Étape 12 - Protéger les données des tickets]].

## Valider le chapitre

- [ ] J’ai réalisé les trois ateliers, contrôlé leurs résultats et expliqué les cas limites. #suivi-csharp-poo

[[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[Chapitre 15 - Créer des classes et manipuler des objets|← Chapitre précédent]] · [[Chapitre 17 - Comprendre l’héritage et le polymorphisme|Chapitre suivant →]]
