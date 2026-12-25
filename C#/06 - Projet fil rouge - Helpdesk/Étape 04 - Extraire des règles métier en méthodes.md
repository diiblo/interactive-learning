---
title: "Fil rouge — Étape 04 — Extraire des règles métier en méthodes"
type: jalon
parcours: fondamentaux-csharp
ordre: 7.1
obligatoire: true
tags: [csharp, learning-by-doing, fondamentaux]
---

# Fil rouge — Étape 04 — Extraire des règles métier en méthodes

> [!info] Projet fil rouge obligatoire
> Ce jalon se réalise après [[Chapitre 07 - Créer des méthodes et découper un programme]]. Il réutilise les acquis précédents sans demander de notion future.

## Ce que tu améliores

Les programmes précédents mélangeaient le calcul, le choix de priorité et l'affichage. Tu vas maintenant isoler les règles pour qu'elles soient **testables sans saisie clavier**.

**Débloqué après :** [[Chapitre 07 - Créer des méthodes et découper un programme]]. **Compétences nouvelles :** fonctions locales `static`, paramètres, `return`.

## Cahier des charges

Écris ces deux méthodes :

- `static decimal CalculerCout(int heures, decimal tarifHoraire, decimal forfait)` : retourne le coût ;
- `static string DeterminerPriorite(bool serviceArrete, bool impactMultiple)` : retourne `P1`, `P2` ou `P3` selon les règles de l'étape 2.

Depuis le programme principal, affiche le coût et la priorité pour un ticket connu. Ne demande pas de saisie : les tests peuvent être réalisés avec des arguments fixes.

**Recette :** `CalculerCout(2,45m,20m) = 110` ; `CalculerCout(0,45m,20m) = 20` ; les quatre priorités P1/P2/P2/P3.

> [!tip]- Conseil avant de coder
> Une méthode de calcul ne doit pas afficher à la console : elle doit **renvoyer** une valeur que le programme principal choisira d'afficher.

> [!success]- Solution expliquée — étape 4
> ```csharp
> decimal total = CalculerCout(2, 45m, 20m);
> string priorite = DeterminerPriorite(true, false);
> Console.WriteLine($"Coût : {total}");
> Console.WriteLine($"Priorité : {priorite}");
>
> static decimal CalculerCout(int heures, decimal tarif, decimal forfait)
> {
>     return heures * tarif + forfait;
> }
>
> static string DeterminerPriorite(bool arret, bool impactMultiple)
> {
>     if (arret && impactMultiple) return "P1";
>     if (arret || impactMultiple) return "P2";
>     return "P3";
> }
> ```
> Le code principal décrit **quoi faire** ; les méthodes définissent **comment calculer**. Le résultat de chaque fonction peut être vérifié sans avoir à naviguer dans un menu.

## Validation

- [ ] Les six appels de test donnent les valeurs prévues et les règles n'affichent rien elles-mêmes. #suivi-csharp-fondamentaux

**À suivre :** [[Étape 05 - Normaliser et dater un ticket]].

[[00 - Sommaire des fondamentaux|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]
