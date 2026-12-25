---
title: "Projet 11 - Construire une bibliothèque de facturation"
type: consolidation
parcours: csharp-poo
ordre: 11
obligatoire: false
debloque_apres: 21
tags: [csharp, learning-by-doing, programmation-objet]
---


# Projet 11 — Construire une bibliothèque de facturation

**À commencer après :** [[Chapitre 21 - Organiser une bibliothèque et tester le code métier]]. Ce projet est facultatif : il ne compte pas dans le pourcentage obligatoire.

## Situation professionnelle

Fournir une petite bibliothèque de facturation fiable et testée.

## Données de départ

- Lignes de facturation : 2 h × 45 euros ; 1 h × 60 euros.
- Une durée négative doit être refusée et ne jamais modifier un total déjà validé.

## Cahier des charges

1. Créer une bibliothèque `Facturation.Metier` et une console cliente ; référencer la bibliothèque.
2. Implémenter une classe `LigneFacture` avec désignation, durée entière et tarif horaire décimal ; calculer `Montant`.
3. Ajouter une méthode de calcul global sur `List<LigneFacture>`.
4. Écrire une console de vérification couvrant total normal, liste vide et durée invalide selon une règle de validation clairement expliquée.
5. Comparer les résultats avec les attentes avant de déclarer le projet terminé.

**Compétences autorisées :** Bibliothèques, constructors, invariants, listes, méthodes et tests (16, 20-21).

## Recette — résultats à prouver

- [ ] La première ligne vaut 90 euros, la seconde 60 euros et le total 150 euros.
- [ ] Une liste vide donne zéro.
- [ ] Une durée négative est refusée : l’application ne fabrique pas de ligne invalide.

> [!tip]- Piste de démarrage
> Dans le constructeur, `throw new ArgumentOutOfRangeException(nameof(heures))` si la durée est négative. Pour la somme, parcours la liste.

> [!success]- Proposition de structure — sans livrer tout le projet
> ```csharp
> public class LigneFacture
> {
>     public int Heures { get; }
>     public decimal Tarif { get; }
>     public decimal Montant => Heures * Tarif;
>     public LigneFacture(int heures, decimal tarif)
>     {
>         if (heures < 0) throw new ArgumentOutOfRangeException(nameof(heures));
>         if (tarif < 0m) throw new ArgumentOutOfRangeException(nameof(tarif));
>         Heures = heures;
>         Tarif = tarif;
>     }
> }
> ```
> 
> Complète toi-même le `Program.cs` et les tests de la recette. Cette structure aide à démarrer sans masquer le travail du projet.

## Réflexion

Explique pourquoi les données et les comportements sont groupés dans les types choisis. Note aussi une limite de ta solution.

- [ ] Projet réalisé, résultats et cas limites vérifiés. #suivi-csharp-poo

[[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[01 - Tableau de bord|Progression]]
