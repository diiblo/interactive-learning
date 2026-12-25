---
title: "Projet de consolidation 01 — Calculer un devis de matériel"
type: consolidation
parcours: fondamentaux-csharp
ordre: 401
obligatoire: false
tags: [csharp, learning-by-doing, fondamentaux]
---

# Projet de consolidation 01 — Calculer un devis de matériel

> [!info] Statut : facultatif
> Accessible après [[Chapitre 04 - Effectuer des calculs et manipuler les opérateurs]]. Tu peux le faire pour consolider tes acquis sans bloquer ta progression obligatoire.

## Contexte et objectif

Une association prépare un devis pour l'achat de **matériel informatique**. Tu dois produire un récapitulatif chiffré à partir de données connues. C'est une consolidation des chapitres 01 à 04, **sans conditions, boucles, tableaux ni fonctions personnelles**.

**Chapitre de déblocage :** [[Chapitre 04 - Effectuer des calculs et manipuler les opérateurs]]. **Temps indicatif :** 30 à 45 min.

## Cahier des charges

Données fixes à placer dans des variables correctement typées :

| Donnée | Valeur |
|---|---:|
| Référence | `IT-009` |
| Prix clavier HT | `24.50m` |
| Nombre de claviers | `3` |
| Frais de livraison | `9.50m` |
| TVA | `20 %` |

1. Conserve le numéro de référence sous forme de texte.
2. Calcule le prix total des claviers.
3. Ajoute la livraison pour obtenir le montant HT.
4. Calcule la TVA **sur ce HT** et le TTC.
5. Affiche le numéro de référence et les quatre résultats numériques.
6. Réessaie avec une quantité de zéro : la livraison reste facturée.

## Résultats de référence

- Produits HT : **73,50**.
- Facture HT : **83,00**.
- TVA : **16,60**.
- Facture TTC : **99,60**.
- Quantité nulle : HT = 9,50 et TTC = 11,40.

Les séparateurs `,` et `.` peuvent différer selon ton poste ; ne cherche pas à imposer la culture française avant le chapitre 08.

> [!tip]- Indices facultatifs
> Pour le premier total, multiplie `prixClavier * nombre`. La TVA doit porter sur **produits + livraison**, et non sur les seuls claviers.

> [!success]- Correction complète — à consulter après avoir essayé
> ```csharp
> string reference = "IT-009";
> decimal prixClavier = 24.50m;
> int quantite = 3;
> decimal livraison = 9.50m;
> decimal tauxTVA = 0.20m;
>
> decimal produits = prixClavier * quantite;
> decimal ht = produits + livraison;
> decimal tva = ht * tauxTVA;
> decimal ttc = ht + tva;
>
> Console.WriteLine($"Référence : {reference}");
> Console.WriteLine($"Produits HT : {produits}");
> Console.WriteLine($"Facture HT : {ht}");
> Console.WriteLine($"TVA : {tva}");
> Console.WriteLine($"TTC : {ttc}");
> ```
> La livraison est ajoutée avant le calcul de taxe, conformément au cahier des charges. Avec zéro clavier, le poste « produits » tombe à zéro, mais la livraison subsiste.

## Critères de validation

Le projet est terminé si les cinq informations principales sont correctes, que la référence ne perd aucun caractère et que le scénario « quantité nulle » est traité par la même formule.

- [ ] Projet terminé et deux scénarios vérifiés. #suivi-csharp-fondamentaux

[[00 - Sommaire des fondamentaux|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]
