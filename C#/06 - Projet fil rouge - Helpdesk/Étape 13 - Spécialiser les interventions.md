---
title: "Étape 13 - Spécialiser les interventions"
type: jalon
parcours: csharp-poo
ordre: 13
obligatoire: true
debloque_apres: 17
tags: [csharp, learning-by-doing, programmation-objet]
---


# Étape 13 — Spécialiser les interventions

**Débloqué après :** [[Chapitre 17 - Comprendre l’héritage et le polymorphisme]].

## Situation

Spécialiser les interventions à distance et sur site sans recopier la règle de facturation.

## Point de départ

- À distance : forfait de 30 euros.
- Sur site : forfait de 20 euros, plus 1 euro par kilomètre.

## Travail à réaliser

1. Créer une classe de base `Intervention` portant sa référence et `virtual decimal Cout()`.
2. Créer les classes dérivées `Distance` et `SurSite`, en redéfinissant `Cout()` avec leurs règles tarifaires.
3. Parcourir une `List<Intervention>` mélangée pour calculer le total sans tester les types.
4. Tester un déplacement de 8 km et une intervention distante.

## Contrôle de fin d’étape

`SurSite(8 km)` vaut 28 euros ; `Distance` vaut 30 euros ; total 58 euros.

> [!tip]- Point de départ facultatif
> ```csharp
> public override decimal Cout() => 20m + Kilometres * 1m;
> ```
> 
> Cet extrait est une **piste**, pas une application complète. Tu dois le placer dans la classe appropriée et vérifier les règles métier.

**Règle de progression :** conserve la version validée de l’étape précédente, puis fais évoluer ton code. N’ajoute pas de fichiers, de base de données ni de GUI à cette étape.

- [ ] Étape réalisée et vérifiée avec les données de test. #suivi-csharp-poo

[[Étape 12 - Protéger les données des tickets|← Étape précédente]] · [[00 - Sommaire de la programmation orientée objet|Sommaire]]
