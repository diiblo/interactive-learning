---
title: "Étape 14 - Séparer les règles et la notification"
type: jalon
parcours: csharp-poo
ordre: 14
obligatoire: true
debloque_apres: 18
tags: [csharp, learning-by-doing, programmation-objet]
---


# Étape 14 — Séparer les règles et la notification

**Débloqué après :** [[Chapitre 18 - Définir des contrats avec interfaces et classes abstraites]].

## Situation

Découpler la clôture d’un ticket de son mode de notification.

## Point de départ

- Un ticket en cours doit pouvoir être clôturé.
- Deux canaux de test : console et mémoire.

## Travail à réaliser

1. Créer `INotification` avec `Envoyer(string)` et deux implémentations.
2. Créer un service `GestionTickets` recevant un `INotification` dans son constructeur.
3. Faire appeler `Ticket.Clore()` puis envoyer une notification via l’interface.
4. Vérifier avec l’implémentation mémoire qu’un message a été enregistré.

## Contrôle de fin d’étape

Le service ne dépend d’aucun canal concret ; un message enregistré pour une clôture réussie.

> [!tip]- Point de départ facultatif
> ```csharp
> class GestionTickets
> {
>     private readonly INotification _notifications;
>     public GestionTickets(INotification notifications) { _notifications = notifications; }
>     public void Clore(Ticket ticket)
>     {
>         ticket.Clore();
>         _notifications.Envoyer($"{ticket.Reference} clôturé");
>     }
> }
> ```
> 
> Cet extrait est une **piste**, pas une application complète. Tu dois le placer dans la classe appropriée et vérifier les règles métier.

**Règle de progression :** conserve la version validée de l’étape précédente, puis fais évoluer ton code. N’ajoute pas de fichiers, de base de données ni de GUI à cette étape.

- [ ] Étape réalisée et vérifiée avec les données de test. #suivi-csharp-poo

[[Étape 13 - Spécialiser les interventions|← Étape précédente]] · [[00 - Sommaire de la programmation orientée objet|Sommaire]]
