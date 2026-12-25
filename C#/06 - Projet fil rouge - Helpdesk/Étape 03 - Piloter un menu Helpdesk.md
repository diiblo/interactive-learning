---
title: "Fil rouge — Étape 03 — Piloter un menu Helpdesk"
type: jalon
parcours: fondamentaux-csharp
ordre: 6.1
obligatoire: true
tags: [csharp, learning-by-doing, fondamentaux]
---

# Fil rouge — Étape 03 — Piloter un menu Helpdesk

> [!info] Projet fil rouge obligatoire
> Ce jalon se réalise après [[Chapitre 06 - Répéter des traitements avec les boucles]]. Il réutilise les acquis précédents sans demander de notion future.

## Ce que tu ajoutes

Tu peux maintenant répéter les actions dans une application console. L'outil affiche un **menu** permettant de simuler le traitement de plusieurs tickets et de consulter le nombre traité.

**Débloqué après :** [[Chapitre 06 - Répéter des traitements avec les boucles]]. **Compétences :** `while`, `switch`, compteur.

## Cahier des charges

Menu à répéter jusqu'à `0` :

- `1` : traiter un ticket et augmenter le compteur ;
- `2` : afficher le nombre de tickets traités ;
- `0` : afficher `Fin du service` et quitter ;
- autre choix : afficher `Commande inconnue` sans quitter.

**Important :** ne tente pas encore de mémoriser tous les tickets. Les **tableaux** seront abordés après les fondamentaux. Le compteur suffit pour cette étape.

**Recette :** séquence `2,1,1,2,9,0` : premier total 0, second total 2, message « commande inconnue », puis arrêt. Une saisie `0` immédiate doit aussi fonctionner.

> [!tip]- Conseil avant de coder
> Déclare le compteur avant la boucle pour qu'il conserve sa valeur. Modifie le choix à chaque tour.

> [!success]- Solution expliquée — étape 3
> ```csharp
> int ticketsTraites = 0;
> string choix = "";
>
> while (choix != "0")
> {
>     Console.WriteLine("1 - Traiter | 2 - Compter | 0 - Quitter");
>     Console.Write("Choix : ");
>     choix = Console.ReadLine() ?? "";
>
>     switch (choix)
>     {
>         case "1":
>             ticketsTraites++;
>             Console.WriteLine("Ticket traité");
>             break;
>         case "2":
>             Console.WriteLine($"Tickets traités : {ticketsTraites}");
>             break;
>         case "0":
>             Console.WriteLine("Fin du service");
>             break;
>         default:
>             Console.WriteLine("Commande inconnue");
>             break;
>     }
> }
> ```
> Chaque `break` concerne le `switch`. Le `while` s'arrête lorsqu'il constate que `choix` vaut `"0"`. Le compteur n'est pas recréé à chaque tour.

## Validation

- [ ] Menu terminé, compteur correct et saisies erronées gérées. #suivi-csharp-fondamentaux

**À suivre :** [[Étape 04 - Extraire des règles métier en méthodes]].

[[00 - Sommaire des fondamentaux|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]
