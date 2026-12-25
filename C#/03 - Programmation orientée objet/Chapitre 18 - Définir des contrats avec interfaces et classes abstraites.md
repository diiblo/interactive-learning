---
title: "Chapitre 18 — Définir des contrats avec interfaces et classes abstraites"
type: cours
parcours: csharp-poo
ordre: 18
obligatoire: true
tags: [csharp, learning-by-doing, programmation-objet]
---

# Chapitre 18 — Définir des contrats avec interfaces et classes abstraites

> [!info] Dans le parcours
> [[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 3 — C# / .NET 10

**Objectif opérationnel :** Décrire des capacités partagées avec des interfaces et choisir l’abstraction adaptée.

**Prérequis :** Chapitre 17 : types dérivés, `virtual`, `override`.

**Méthode :** lis l’explication, exécute la démonstration dans son propre `Program.cs`, puis résous les ateliers avant d’ouvrir les corrigés.

## 1. Un contrat décrit une capacité, pas une parenté

Un système Helpdesk doit parfois envoyer une notification par écran ou enregistrer une trace. Ces classes n'ont pas besoin d'hériter d'un même parent métier : elles ont en commun la capacité d'effectuer une opération.

Une **interface** décrit une API minimale que différents types peuvent implémenter. Elle porte souvent un nom commençant par `I`.

## 2. Définir et implémenter une interface

```csharp
INotification canal = new NotificationConsole();
canal.Envoyer("INC-501 clôturé"); // Console : INC-501 clôturé

interface INotification
{
    void Envoyer(string message);
}

class NotificationConsole : INotification
{
    public void Envoyer(string message)
    {
        Console.WriteLine($"Console : {message}");
    }
}
```

`INotification` n'est pas un objet concret : `new INotification()` est impossible. Une classe qui indique `: INotification` doit fournir les membres du contrat (ici une méthode publique `Envoyer`). L'appelant dépend du **contrat** plutôt que du canal précis.

## 3. Plusieurs implémentations, un seul programme client

```csharp
static void AnnoncerCloture(INotification notification, string reference)
{
    notification.Envoyer($"{reference} clôturé");
}

AnnoncerCloture(new NotificationConsole(), "INC-501");
AnnoncerCloture(new NotificationSilencieuse(), "INC-502");
// Console : INC-501 clôturé
// Le deuxième appel ne produit rien

interface INotification { void Envoyer(string message); }
class NotificationConsole : INotification
{
    public void Envoyer(string message) => Console.WriteLine($"Console : {message}");
}
class NotificationSilencieuse : INotification
{
    public void Envoyer(string message) { }
}
```

La fonction cliente ne change pas lorsque l'implémentation change. Cela permettra au chapitre 21 de remplacer une vraie dépendance par un **faux objet de test**.

> [!warning] Une notification silencieuse n'est pas une solution de production
> Ici, elle sert uniquement à visualiser deux implémentations du même contrat. Dans une application réelle, perdre des notifications sans trace n'est pas acceptable ; préfère une journalisation ou une réponse explicite.

### Garder la dépendance choisie à la construction

Lorsqu’un service reçoit une implémentation de `INotification` dans son constructeur, il peut la conserver dans un **champ privé** pour l’utiliser plus tard. Le mot `readonly` interdit de réaffecter ce champ en dehors de sa déclaration ou d’un constructeur : le canal choisi ne changera pas par accident.

```csharp
class ServiceAlerte
{
    private readonly INotification _notification;
    public ServiceAlerte(INotification notification)
    {
        _notification = notification;
    }
    public void Signaler(string message) => _notification.Envoyer(message);
}

interface INotification { void Envoyer(string message); }
```

La dépendance reste un contrat ; le constructeur fournit une implémentation concrète au moment de créer le service. Cet exemple présente la syntaxe à utiliser dans l’étape 14 du fil rouge.

## 4. Un objet peut implémenter plusieurs interfaces

L'héritage de classes C# ne permet qu'une seule classe de base directe, mais une classe peut implémenter plusieurs interfaces. Chaque interface représente une capacité précise.

```csharp
interface IIdentifiable { string Reference { get; } }
interface ICloturable { void Clore(); }
class Ticket : IIdentifiable, ICloturable
{
    public string Reference { get; } = "INC-600";
    public bool EstClos { get; private set; }
    public void Clore() { EstClos = true; }
}
```

Cette définition peut être placée sous un `Program.cs` ou répartie en fichiers. `string Reference { get; }` dans l'interface annonce seulement ce qui doit être exposé ; l'implémentation porte le comportement concret.

## 5. Classe abstraite : base commune et travail imposé

Une **classe abstraite** permet à la fois de partager des données, du code et d'imposer certaines opérations aux dérivées. On ne peut pas l'instancier directement.

```csharp
Intervention prestation = new PrestationDistance("INT-30");
Console.WriteLine(prestation.Libelle());  // INT-30
Console.WriteLine(prestation.Cout());     // 25

abstract class Intervention
{
    public string Reference { get; }
    protected Intervention(string reference) { Reference = reference; }
    public string Libelle() => Reference;
    public abstract decimal Cout();
}
class PrestationDistance : Intervention
{
    public PrestationDistance(string reference) : base(reference) { }
    public override decimal Cout() => 25m;
}
```

`abstract decimal Cout()` n'a pas de corps dans la classe abstraite. Toute classe dérivée **concrète** doit l'implémenter. `protected Intervention(...)` est accessible dans les constructeurs dérivés.

## 6. Interface ou classe abstraite ?

| Besoin | Outil adapté |
|---|---|
| Des services différents savent envoyer un message | Interface `INotification` |
| Plusieurs interventions partagent une référence et un calcul de coût obligatoire | Classe abstraite `Intervention` |
| Un ticket possède un technicien | Composition : propriété `Technicien` |

Évite les interfaces inventées sans besoin réel. Pour une classe utilisée à un seul endroit, une interface supplémentaire n'est pas automatiquement un progrès. Le but est de **réduire le couplage**, pas d'ajouter des couches sans raison.

## Ateliers — essaie avant de lire le corrigé

> [!question]- Atelier 18.1 — Deux canaux de notification (Pratique guidée)
> **À réaliser :** Déclare `INotification` avec `Envoyer(string)`. Ajoute `NotificationConsole` qui préfixe le texte par `[CONSOLE]` et `NotificationArchive` qui préfixe par `[ARCHIVE]`. Appelle les deux avec la même méthode `Informer(INotification, string)`.
>
> **Résultat attendu :** `[CONSOLE] Ticket clos`, puis `[ARCHIVE] Ticket clos`.
>
> > [!tip]- Indice facultatif
> > La méthode `Informer` reçoit le type interface et appelle uniquement `Envoyer`.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > Informer(new NotificationConsole(), "Ticket clos");
> > Informer(new NotificationArchive(), "Ticket clos");
> >
> > static void Informer(INotification service, string texte) => service.Envoyer(texte);
> > interface INotification { void Envoyer(string message); }
> > class NotificationConsole : INotification
> > {
> >     public void Envoyer(string message) => Console.WriteLine($"[CONSOLE] {message}");
> > }
> > class NotificationArchive : INotification
> > {
> >     public void Envoyer(string message) => Console.WriteLine($"[ARCHIVE] {message}");
> > }
> > ```
> >
> > **Pourquoi cette solution ?** `Informer` dépend du contrat commun ; aucun test de type ne lui est nécessaire. La seconde implémentation simule un canal d'archive : elle ne stocke pas réellement de fichier.
> >
> > **Vérifications complémentaires :** Appelle `Informer` avec une chaîne vide et note le comportement choisi.

> [!question]- Atelier 18.2 — Imposer un calcul dans les classes dérivées (Mise en application)
> **À réaliser :** Crée une classe abstraite `Abonnement` avec une propriété `Nom` et une méthode abstraite `PrixMensuel()`. Crée `AbonnementStandard` à 12 euros et `AbonnementPro` à 29 euros. Affiche le nom et le prix de chaque abonnement dans une `List<Abonnement>`.
>
> **Résultat attendu :** `Standard : 12`, `Pro : 29`.
>
> > [!tip]- Indice facultatif
> > La classe abstraite peut contenir un constructeur commun et la méthode doit être redéfinie dans chaque dérivée.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > List<Abonnement> abonnements = new() { new AbonnementStandard(), new AbonnementPro() };
> > foreach (Abonnement abonnement in abonnements)
> >     Console.WriteLine($"{abonnement.Nom} : {abonnement.PrixMensuel()}");
> >
> > abstract class Abonnement
> > {
> >     public string Nom { get; }
> >     protected Abonnement(string nom) { Nom = nom; }
> >     public abstract decimal PrixMensuel();
> > }
> > class AbonnementStandard : Abonnement
> > {
> >     public AbonnementStandard() : base("Standard") { }
> >     public override decimal PrixMensuel() => 12m;
> > }
> > class AbonnementPro : Abonnement
> > {
> >     public AbonnementPro() : base("Pro") { }
> >     public override decimal PrixMensuel() => 29m;
> > }
> > ```
> >
> > **Pourquoi cette solution ?** La méthode abstraite rend le calcul obligatoire. La liste peut traiter des abonnements différents sans connaître leur classe concrète.
> >
> > **Vérifications complémentaires :** Ajoute une troisième formule, puis vérifie que la boucle reste inchangée.

> [!question]- Atelier 18.3 — Vérifier une clôture sans dépendance réelle (Autonomie et cas limites)
> **À réaliser :** Écris `INotification` et une classe `NotificationMemoire` qui ajoute chaque message reçu dans `List<string> Messages`. Écris `CloreEtNotifier(INotification)` qui envoie `Clôture effectuée`. Teste que la liste contient exactement un message.
>
> **Résultat attendu :** Nombre de messages `1`, premier élément `Clôture effectuée`.
>
> > [!tip]- Indice facultatif
> > Passe l’instance mémoire à une méthode acceptant `INotification`. Garde une référence à l’instance pour vérifier la liste.
>
> > [!success]- Corrigé expliqué — à ouvrir après essai
> > ```csharp
> > NotificationMemoire memoire = new NotificationMemoire();
> > CloreEtNotifier(memoire);
> > Console.WriteLine(memoire.Messages.Count);
> > Console.WriteLine(memoire.Messages[0]);
> >
> > static void CloreEtNotifier(INotification service)
> > {
> >     service.Envoyer("Clôture effectuée");
> > }
> > interface INotification { void Envoyer(string message); }
> > class NotificationMemoire : INotification
> > {
> >     public List<string> Messages { get; } = new();
> >     public void Envoyer(string message) { Messages.Add(message); }
> > }
> > ```
> >
> > **Pourquoi cette solution ?** La notification est capturée en mémoire : c'est une première forme de remplacement d'une dépendance lors d'un test, sans fichier ni connexion externe.
> >
> > **Vérifications complémentaires :** Appelle deux fois la méthode : le nombre doit devenir 2.

## Consolider les acquis

**Contrat de sortie :** je peux refaire un exemple sans le recopier, expliquer les mécanismes utilisés et réussir les tests complémentaires des trois ateliers.

**Projet facultatif débloqué :** [[Projet 10 - Concevoir un système de notifications]].

**Fil rouge à réaliser après ce chapitre :** [[Étape 14 - Séparer les règles et la notification]].

## Valider le chapitre

- [ ] J’ai réalisé les trois ateliers, contrôlé leurs résultats et expliqué les cas limites. #suivi-csharp-poo

[[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[Chapitre 17 - Comprendre l’héritage et le polymorphisme|← Chapitre précédent]] · [[Chapitre 19 - Choisir entre génériques, records et structures|Chapitre suivant →]]
