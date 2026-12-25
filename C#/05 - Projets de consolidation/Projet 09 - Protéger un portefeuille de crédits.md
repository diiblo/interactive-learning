---
title: "Projet 09 - Protéger un portefeuille de crédits"
type: consolidation
parcours: csharp-poo
ordre: 9
obligatoire: false
debloque_apres: 16
tags: [csharp, learning-by-doing, programmation-objet]
---


# Projet 09 — Protéger un portefeuille de crédits

**À commencer après :** [[Chapitre 16 - Encapsuler les données avec propriétés et constructeurs]]. Ce projet est facultatif : il ne compte pas dans le pourcentage obligatoire.

## Situation professionnelle

Protéger les crédits d’une carte de services Helpdesk.

## Données de départ

- Crédit initial : 100 unités.
- Débits demandés : 30, 85 et 70 unités ; les crédits ne doivent jamais devenir négatifs.

## Cahier des charges

1. Créer une classe `CarteCredit` avec constructeur, `Solde` lisible et non modifiable de l’extérieur.
2. Implémenter `Debiter(int montant)` qui renvoie un booléen et ne modifie rien lors d’un refus.
3. Exécuter successivement les trois débits et afficher succès/échec et solde.
4. Ajouter un scénario de montant négatif et un second appel identique refusé.

**Compétences autorisées :** Encapsulation, propriétés et constructeur (16), conditions et méthodes.

## Recette — résultats à prouver

- [ ] Débit 30 accepté : solde 70.
- [ ] Débit 85 refusé : solde 70.
- [ ] Débit 70 accepté : solde 0.
- [ ] Tout débit refusé laisse le solde inchangé.

> [!tip]- Piste de démarrage
> Vérifie les montants **avant** toute affectation au solde.

> [!success]- Proposition de structure — sans livrer tout le projet
> ```csharp
> class CarteCredit
> {
>     public int Solde { get; private set; }
>     public CarteCredit(int initial) { Solde = Math.Max(0, initial); }
>     public bool Debiter(int montant)
>     {
>         if (montant < 0 || montant > Solde) return false;
>         Solde -= montant;
>         return true;
>     }
> }
> ```
> 
> Complète toi-même le `Program.cs` et les tests de la recette. Cette structure aide à démarrer sans masquer le travail du projet.

## Réflexion

Explique pourquoi les données et les comportements sont groupés dans les types choisis. Note aussi une limite de ta solution.

- [ ] Projet réalisé, résultats et cas limites vérifiés. #suivi-csharp-poo

[[00 - Sommaire de la programmation orientée objet|Sommaire]] · [[01 - Tableau de bord|Progression]]
