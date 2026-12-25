---
title: "Fil rouge — Étape 01 — Calculer le coût d'une intervention"
type: jalon
parcours: fondamentaux-csharp
ordre: 4.1
obligatoire: true
tags: [csharp, learning-by-doing, fondamentaux]
---

# Fil rouge — Étape 01 — Calculer le coût d'une intervention

> [!info] Projet fil rouge obligatoire
> Ce jalon se réalise après [[Chapitre 04 - Effectuer des calculs et manipuler les opérateurs]]. Il réutilise les acquis précédents sans demander de notion future.

## Ce que tu construis

**Helpdesk Console** est un futur outil de suivi d'interventions informatiques. Sa première étape ne stocke pas encore les tickets : elle calcule **le coût estimé d'une intervention unique** à partir de constantes et variables fournies. Le but est de préparer une règle métier vérifiable, sans conditions ni collections.

**Débloqué après :** [[Chapitre 04 - Effectuer des calculs et manipuler les opérateurs]]. **Compétences :** types, variables, opérations, interpolation.

## Cahier des charges

- Référence du ticket : `IT-001` (`string`).
- Durée : 2 heures (`int`).
- Tarif horaire : 45 € (`decimal`).
- Déplacement : 20 € (`decimal`).
- Calcul : `coût = durée × tarif horaire + déplacement`.
- Afficher : référence, durée, montant de main-d'œuvre et coût total.

**Recette :** 2 heures → 90 de main-d'œuvre et 110 de coût ; 0 heure → 0 de main-d'œuvre et 20 de coût. Aucun format monétaire localisé n'est exigé à cette étape.

> [!tip]- Conseil avant de coder
> Utilise deux variables distinctes pour la main-d'œuvre et le coût total. Préserve la référence `IT-001` comme une chaîne.

> [!success]- Solution expliquée — étape 1
> ```csharp
> string reference = "IT-001";
> int heures = 2;
> decimal tauxHoraire = 45m;
> decimal deplacement = 20m;
>
> decimal mainOeuvre = heures * tauxHoraire;
> decimal total = mainOeuvre + deplacement;
> Console.WriteLine($"Ticket : {reference}");
> Console.WriteLine($"Durée : {heures} h");
> Console.WriteLine($"Main d'œuvre : {mainOeuvre}");
> Console.WriteLine($"Estimation : {total}");
> ```
> La première règle métier calcule un montant et n'exige aucune syntaxe conditionnelle non encore enseignée. **Conserve ton projet** : les étapes suivantes reprendront cette idée, mais peuvent remplacer `Program.cs`.

## Validation

- [ ] Deux cas de coût contrôlés ; calcul et référence justifiés. #suivi-csharp-fondamentaux

**À suivre :** [[Étape 02 - Qualifier la priorité d'une intervention]].

[[00 - Sommaire des fondamentaux|Retour au sommaire]] · [[01 - Tableau de bord|Progression]]
