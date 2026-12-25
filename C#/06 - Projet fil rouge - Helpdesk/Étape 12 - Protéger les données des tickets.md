---
title: "Étape 12 - Protéger les données des tickets"
type: jalon
parcours: csharp-poo
ordre: 12
obligatoire: true
debloque_apres: 16
tags: [csharp, learning-by-doing, programmation-objet]
---


# Étape 12 — Protéger les données des tickets

**Débloqué après :** [[Chapitre 16 - Encapsuler les données avec propriétés et constructeurs]].

## Situation

Empêcher les incohérences d’état dans chaque ticket.

## Point de départ

- Reprendre les objets de l’étape 11.
- Règles nouvelles : référence non vide, durée non négative, statut initial ouvert.

## Travail à réaliser

1. Remplacer les champs publics par des propriétés en lecture seule ou à setter privé.
2. Créer un constructeur qui impose les données initiales nécessaires ; décider comment refuser une création invalide (fabrique ou autre stratégie expliquée au chapitre).
3. Ajouter `bool DefinirDuree(int)` et `Clore()` ; bloquer une durée négative.
4. Tester création, durée refusée, clôture et second appel à `Clore()`.

## Contrôle de fin d’étape

Les états non valides sont refusés ; une opération rejetée ne change pas les données ; le deuxième appel à `Clore()` laisse le ticket fermé.

> [!tip]- Point de départ facultatif
> ```csharp
> public bool DefinirDuree(int minutes)
> {
>     if (minutes < 0) return false;
>     DureeMinutes = minutes;
>     return true;
> }
> ```
> 
> Cet extrait est une **piste**, pas une application complète. Tu dois le placer dans la classe appropriée et vérifier les règles métier.

**Règle de progression :** conserve la version validée de l’étape précédente, puis fais évoluer ton code. N’ajoute pas de fichiers, de base de données ni de GUI à cette étape.

- [ ] Étape réalisée et vérifiée avec les données de test. #suivi-csharp-poo

[[Étape 11 - Créer les premiers objets Ticket|← Étape précédente]] · [[00 - Sommaire de la programmation orientée objet|Sommaire]]
