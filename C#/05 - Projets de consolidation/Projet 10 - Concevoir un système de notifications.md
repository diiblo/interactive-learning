---
title: "Projet 10 - Concevoir un système de notifications"
type: consolidation
parcours: csharp-poo
ordre: 10
obligatoire: false
debloque_apres: 18
tags: [csharp, learning-by-doing, programmation-objet]
---


# Projet 10 — Concevoir un système de notifications

**À commencer après :** [[Chapitre 18 - Définir des contrats avec interfaces et classes abstraites]]. Ce projet est facultatif : il ne compte pas dans le pourcentage obligatoire.

## Situation professionnelle

Concevoir un service d’alerte interchangeable sans réseau ni fichiers.

## Données de départ

- Messages : `INC-301 créé`, `INC-301 clôturé`.
- Deux canaux : affichage console et mémorisation dans une liste.

## Cahier des charges

1. Définir `INotification` avec `Envoyer(string message)`.
2. Créer `NotificationConsole` et `NotificationMemoire` implémentant le contrat.
3. Faire accepter `INotification` par une méthode `Publier`, sans connaître l’implémentation utilisée.
4. Envoyer les deux messages à l’implémentation mémoire et vérifier la liste ; envoyer le premier en console.

**Compétences autorisées :** Interfaces, composition, polymorphisme (17-18), listes.

## Recette — résultats à prouver

- [ ] Le canal mémoire conserve exactement deux messages dans l’ordre.
- [ ] La méthode `Publier` fonctionne pour les deux classes sans `if` de type.
- [ ] Aucune dépendance réseau ni fichier.

> [!tip]- Piste de démarrage
> La classe `NotificationMemoire` possède `List<string> Messages { get; } = new();`.

> [!success]- Proposition de structure — sans livrer tout le projet
> ```csharp
> interface INotification { void Envoyer(string message); }
> class NotificationConsole : INotification
> {
>     public void Envoyer(string message) => Console.WriteLine(message);
> }
> class NotificationMemoire : INotification
> {
>     public List<string> Messages { get; } = new();
>     public void Envoyer(string message) => Messages.Add(message);
> }
> ```
> 
> Complète toi-même le `Program.cs` et les tests de la recette. Cette structure aide à démarrer sans masquer le travail du projet.

## Réflexion

Explique pourquoi les données et les comportements sont groupés dans les types choisis. Note aussi une limite de ta solution.

- [ ] Projet réalisé, résultats et cas limites vérifiés. #suivi-csharp-poo

[[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[01 - Tableau de bord|Progression]]
