---
title: "Étape 15 - Tester le coeur métier du Helpdesk"
type: jalon
parcours: csharp-poo
ordre: 15
obligatoire: true
debloque_apres: 21
tags: [csharp, learning-by-doing, programmation-objet]
---


# Étape 15 — Tester le coeur métier du Helpdesk

**Débloqué après :** [[Chapitre 21 - Organiser une bibliothèque et tester le code métier]].

## Situation

Livrer le noyau Helpdesk sous forme de bibliothèque réutilisable avec vérifications automatiques.

## Point de départ

- Reprendre la classe `Ticket`, le contrat `INotification` et le service `GestionTickets`.
- Aucune base de données, API ni application WinForms à cette étape.

## Travail à réaliser

1. Créer les projets `Helpdesk.Metier`, `Helpdesk.Console` et `Helpdesk.Verifications`.
2. Mettre les règles et les interfaces dans la bibliothèque ; laisser la console gérer seulement les entrées/sorties.
3. Référencer la bibliothèque depuis les deux consoles.
4. Écrire au moins cinq vérifications : état initial, clôture, répétition, validation de la durée, notification mémoire.
5. Exécuter les consoles et conserver les résultats obtenus.

## Contrôle de fin d’étape

Les cinq scénarios produisent les résultats attendus et l’application fonctionne sans recopier les règles métier.

> [!tip]- Point de départ facultatif
> ```csharp
> static void Verifier(bool ok, string scenario)
> {
>     if (!ok) throw new InvalidOperationException($"ÉCHEC : {scenario}");
> }
> ```
> 
> Cet extrait est une **piste**, pas une application complète. Tu dois le placer dans la classe appropriée et vérifier les règles métier.

**Règle de progression :** conserve la version validée de l’étape précédente, puis fais évoluer ton code. N’ajoute pas de fichiers, de base de données ni de GUI à cette étape.

- [ ] Étape réalisée et vérifiée avec les données de test. #suivi-csharp-poo

[[Étape 14 - Séparer les règles et la notification|← Étape précédente]] · [[00 - Sommaire de la programmation orientée objet|Sommaire]]
