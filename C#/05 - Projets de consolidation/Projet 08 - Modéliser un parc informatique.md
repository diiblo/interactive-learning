---
title: "Projet 08 - Modéliser un parc informatique"
type: consolidation
parcours: csharp-poo
ordre: 8
obligatoire: false
debloque_apres: 15
tags: [csharp, learning-by-doing, programmation-objet]
---


# Projet 08 — Modéliser un parc informatique

**À commencer après :** [[Chapitre 15 - Créer des classes et manipuler des objets]]. Ce projet est facultatif : il ne compte pas dans le pourcentage obligatoire.

## Situation professionnelle

Gérer un parc de postes informatiques avec des objets identifiables.

## Données de départ

- `PC-101` : portable, disponible ; `PC-102` : fixe, indisponible ; `PC-103` : portable, disponible.
- Trois équipements distincts, avec un nom, une catégorie et une disponibilité.

## Cahier des charges

1. Créer une classe `Equipement` avec au moins `Reference`, `Categorie` et `Disponible`, puis une méthode `Resume()`.
2. Construire les trois objets à partir des données fournies, puis les ranger dans une `List<Equipement>`.
3. Afficher tous les résumés et compter les postes disponibles.
4. Modifier uniquement la disponibilité de `PC-102` et constater que les autres objets ne changent pas.

**Compétences autorisées :** Classes, instances, méthodes d’instance, listes et boucles (15, 11).

## Recette — résultats à prouver

- [ ] Initialement : trois équipements dont deux disponibles.
- [ ] Après changement de `PC-102` : trois disponibles.
- [ ] Une liste vide donne zéro équipement disponible.

> [!tip]- Piste de démarrage
> La méthode `Resume()` travaille sur ses propres champs. Le compteur se met à jour pendant le `foreach`.

> [!success]- Proposition de structure — sans livrer tout le projet
> ```csharp
> class Equipement
> {
>     public string Reference = "";
>     public string Categorie = "";
>     public bool Disponible;
>     public string Resume() => $"{Reference} - {Categorie} - {Disponible}";
> }
> ```
> 
> Complète toi-même le `Program.cs` et les tests de la recette. Cette structure aide à démarrer sans masquer le travail du projet.

## Réflexion

Explique pourquoi les données et les comportements sont groupés dans les types choisis. Note aussi une limite de ta solution.

- [ ] Projet réalisé, résultats et cas limites vérifiés. #suivi-csharp-poo

[[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[01 - Tableau de bord|Progression]]
