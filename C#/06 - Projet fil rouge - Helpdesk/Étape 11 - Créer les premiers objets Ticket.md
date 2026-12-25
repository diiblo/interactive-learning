---
title: "Étape 11 - Créer les premiers objets Ticket"
type: jalon
parcours: csharp-poo
ordre: 11
obligatoire: true
debloque_apres: 15
tags: [csharp, learning-by-doing, programmation-objet]
---


# Étape 11 — Créer les premiers objets Ticket

**Débloqué après :** [[Chapitre 15 - Créer des classes et manipuler des objets]].

## Situation

Transformer les tickets dispersés des premières parties en vrais objets.

## Point de départ

- `INC-201` : réseau, priorité haute, 35 min.
- `INC-202` : compte utilisateur, priorité normale, 20 min.

## Travail à réaliser

1. Déclarer une classe `Ticket` avec référence, catégorie, priorité et durée, ainsi qu’une méthode `Resume()`.
2. Créer les deux instances et les afficher.
3. Ranger les objets dans une `List<Ticket>` et calculer le nombre de tickets prioritaires.
4. Vérifier que changer la durée d’un seul ticket n’affecte pas l’autre.

## Contrôle de fin d’étape

Deux résumés distincts ; un ticket prioritaire ; les valeurs ne se mélangent jamais.

> [!tip]- Point de départ facultatif
> ```csharp
> class Ticket
> {
>     public string Reference = "";
>     public string Categorie = "";
>     public bool Prioritaire;
>     public int DureeMinutes;
>     public string Resume() => $"{Reference} - {Categorie} - {DureeMinutes} min";
> }
> ```
> 
> Cet extrait est une **piste**, pas une application complète. Tu dois le placer dans la classe appropriée et vérifier les règles métier.

**Règle de progression :** conserve la version validée de l’étape précédente, puis fais évoluer ton code. N’ajoute pas de fichiers, de base de données ni de GUI à cette étape.

- [ ] Étape réalisée et vérifiée avec les données de test. #suivi-csharp-poo

Reprends d’abord l'[[Étape 10 - Vérifier les recherches et préparer la suite orientée objet|étape 10]] (partie 2). · [[00 - Sommaire de la programmation orientée objet|Sommaire]]
