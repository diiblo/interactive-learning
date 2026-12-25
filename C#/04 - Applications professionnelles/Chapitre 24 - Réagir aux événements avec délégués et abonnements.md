---
title: "Chapitre 24 — Réagir aux événements avec délégués et abonnements"
type: cours
parcours: csharp-applications-v1
ordre: 24
obligatoire: true
tags: [csharp, applications-professionnelles, learning-by-doing]
---
# Chapitre 24 — Réagir aux événements avec délégués et abonnements

> [!info] Dans le parcours
> [[00 - Sommaire des applications professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]] · Partie 4 — .NET 10 / C# 14

**Objectif concret :** Créer et utiliser des événements typés, s’abonner et se désabonner sans déclencher de notifications fantômes.

**Prérequis :** Chapitres 07, 15–21 : méthodes, classes, propriétés et interfaces. Aucun contrôle graphique requis.

**Comment travailler :** lis une section, **reproduis le code dans le projet et le fichier indiqués**, compare le résultat, puis tente les ateliers. Un exercice ne nécessite aucune API non expliquée : lorsqu'une petite API complémentaire est fournie dans sa consigne, il faut seulement la réutiliser.

## Cours pas à pas


### 1. Distinguer appel direct, délégué et événement

Un **délégué** représente une méthode que l'on pourra invoquer plus tard. `Action<string>` représente une action recevant une chaîne, sans résultat retourné. Un **événement** permet à un composant d'annoncer « quelque chose s'est produit » sans connaître ses abonnés.

```csharp
Action<string> afficher = message => Console.WriteLine(message);
afficher("Ticket pris en charge");
```

Le `=>` introduit ici une expression lambda, déjà pratiquée avec LINQ. À la différence d'un champ de délégué exposé librement, un `event` public ne peut être déclenché que par la classe qui le déclare.


### 2. Créer un événement lié à une action métier

Voici un programme complet. Le type `EventHandler<T>` reçoit l'émetteur et des informations sur le changement. `EventArgs` est la classe de base des informations événementielles.

```csharp
HelpdeskService service = new();
service.TicketCree += AfficherTicket;
service.Creer("INC-24");
service.TicketCree -= AfficherTicket;
service.Creer("INC-25"); // aucun message

static void AfficherTicket(object? source, TicketEventArgs e)
    => Console.WriteLine($"Création : {e.Reference}");

public sealed class TicketEventArgs(string reference) : EventArgs
{
    public string Reference { get; } = reference;
}
public sealed class HelpdeskService
{
    public event EventHandler<TicketEventArgs>? TicketCree;
    public void Creer(string reference)
    {
        if (string.IsNullOrWhiteSpace(reference))
            throw new ArgumentException("Référence vide.");
        TicketCree?.Invoke(this, new TicketEventArgs(reference));
    }
}
```

L'opérateur `?.Invoke` n'invoque rien lorsqu'aucun gestionnaire n'est abonné. `+=` abonne, `-=` désabonne. Les événements ne remplacent pas les règles métier : la validation se fait dans `Creer`.


### 3. Désabonnement et durée de vie

Si un objet garde un abonnement à un événement d'un objet de longue durée, il peut rester référencé même après la fermeture d'un écran. Il faut alors se désabonner lorsque l'écran n'a plus besoin de recevoir les notifications. Ne déclenche pas un événement avant de terminer la modification métier qui le justifie.

**Tests utiles :** aucun abonné ; un seul abonné ; deux abonnés ; suppression d'un abonnement. Le même principe servira dans WinForms au chapitre 26.


## Ateliers — travailler avant de découvrir les corrigés

Chaque atelier possède un résultat contrôlable. Les solutions sont repliées pour laisser le temps de chercher. L'indice ne constitue pas une obligation de le lire.


> [!question]- Atelier 24.1 — Recevoir une notification unique
> **Consigne :** Abonne une méthode à `TicketCree`, crée un ticket et affiche sa référence.
>
> **Résultat attendu :** Une seule ligne `Création : INC-40`.
>
> > [!tip]- Indice facultatif
> > Copie `HelpdeskService` du cours et utilise `+=`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > HelpdeskService service = new();
> > service.TicketCree += Reception;
> > service.Creer("INC-40");
> > static void Reception(object? sender, TicketEventArgs e)
> >     => Console.WriteLine($"Création : {e.Reference}");
> > // Déclare TicketEventArgs et HelpdeskService comme dans la démonstration.
> > ```
> >
> > **Pourquoi :** L’abonnement relie la méthode à l’événement ; `Creer` est seul autorisé à le déclencher.
> >
> > **Tests complémentaires :** Essaye avec une référence vide : la validation doit lever une exception.
>


> [!question]- Atelier 24.2 — Ne plus notifier après désabonnement
> **Consigne :** Crée un ticket avant puis après un désabonnement ; vérifie qu’un seul message apparaît.
>
> **Résultat attendu :** La seconde création n’affiche aucun message.
>
> > [!tip]- Indice facultatif
> > Conserve exactement la même instance de délégué pour `+=` et `-=`.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > HelpdeskService service = new();
> > service.TicketCree += Reception;
> > service.Creer("INC-41");
> > service.TicketCree -= Reception;
> > service.Creer("INC-42");
> > static void Reception(object? sender, TicketEventArgs e)
> >     => Console.WriteLine(e.Reference);
> > // Reprends les deux classes de la démonstration.
> > ```
> >
> > **Pourquoi :** Le désabonnement retire uniquement le gestionnaire enregistré ; la création reste possible.
> >
> > **Tests complémentaires :** Ajoute un deuxième gestionnaire avant le premier ticket et vérifie son comportement.
>


> [!question]- Atelier 24.3 — Prévenir deux observateurs
> **Consigne :** Abonne une méthode d’affichage et une méthode de comptage ; deux créations doivent incrémenter le compteur à 2.
>
> **Résultat attendu :** Le programme affiche `2` après deux appels à `Creer`.
>
> > [!tip]- Indice facultatif
> > Une fonction locale peut incrémenter une variable capturée par une lambda.
>
> > [!success]- Corrigé expliqué — à consulter après ton essai
> > **Solution de référence :**
> >
> > ```csharp
> > HelpdeskService service = new();
> > int compteur = 0;
> > service.TicketCree += (sender, e) => compteur++;
> > service.TicketCree += (sender, e) => Console.WriteLine(e.Reference);
> > service.Creer("INC-1");
> > service.Creer("INC-2");
> > Console.WriteLine(compteur); // 2
> > // Classes TicketEventArgs et HelpdeskService identiques au cours.
> > ```
> >
> > **Pourquoi :** L’événement distribue le même changement à plusieurs abonnés indépendants.
> >
> > **Tests complémentaires :** Sans abonné, `Creer` ne doit pas échouer.
>


## Bilan et prochaine étape

**Tu dois savoir :** Créer et utiliser des événements typés, s’abonner et se désabonner sans déclencher de notifications fantômes.

**Pour vérifier ta maîtrise :** refais au moins un exercice sans regarder la solution, explique chaque nouvelle API de ce chapitre et confirme les cas limites. Ne coche la validation qu'après cette vérification.

**Transition :** Nous savons désormais réagir à des changements. Une interface Windows Forms utilisera les mêmes principes avec ses boutons et ses contrôles.

- [ ] J'ai réalisé les trois ateliers, expliqué les solutions et vérifié les cas limites. #suivi-csharp-apps-v1

[[00 - Sommaire des applications professionnelles|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]


**Précédent :** [[Chapitre 23 - Enregistrer et relire des objets au format JSON]]

**Suivant :** [[Chapitre 25 - Construire une interface Windows Forms]]
