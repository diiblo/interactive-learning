---
title: "Jalon 01 — Cartographie d'un pipeline de devises"
type: jalon
parcours: ssis-lbd
partie: 1
ordre: 1
obligatoire: true
tags: [ssis, learning-by-doing, adventureworksdw2025]
---

# Jalon 01 — Cartographie d'un pipeline de devises

[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 01 - Comprendre ETL et SSIS|Chapitre 01]]

**Déblocage :** après le chapitre 01. **Prérequis autorisés :** extraction, transformation, chargement, package, Control Flow et Data Flow. Il ne faut **pas** ouvrir Visual Studio ici.

## Commande de la responsable BI

> « Nous recevons un fichier de taux de change. Je veux savoir où il sera chargé, ce qui se passera pour une devise inconnue et comment l'équipe pourra constater qu'aucune ligne n'a été perdue. »

**À produire :** une page Markdown présentant (1) la source et ses champs ; (2) les règles de transformation/validation ; (3) une table de destination de laboratoire ; (4) une branche de rejet ; (5) un tableau de contrôle des comptages. Utilise `SampleCurrencyData.txt` comme source future officielle sans affirmer l'avoir déjà chargé.

| Flux | Règle proposée |
|---|---|
| Lignes lues | Toutes les lignes de données du fichier, hors éventuel en-tête |
| Lignes acceptées | Format date, code devise et taux exploitables ; devise reconnue |
| Lignes rejetées | Code inconnu, date invalide, taux non exploitable |
| Réconciliation | `lues = acceptées + rejetées` (à vérifier après exécution) |

> [!tip]- Indice
> Dessine deux niveaux : le Control Flow orchestre une Data Flow Task ; le Data Flow transporte les lignes vers les deux issues possibles.

> [!success]- Proposition de solution expliquée
> ```text
> Control Flow : [Démarrer] -> [Data Flow Task] -> [Contrôler les compteurs]
>                                       |
> Data Flow : [Fichier devises] -> [Contrôles / Lookup] --valide--> [Table d'essai]
>                                                   └--rejet----> [Rejets]
> ```
> Cette solution montre la différence entre le **traitement des lignes** et l'**enchaînement des tâches**. Les composants exacts et leur configuration seront appris plus tard ; ici, le schéma n'est pas encore un package exécutable.

## Vérification personnelle

- [ ] Ma cartographie identifie la source, les transformations, la destination et les rejets.
- [ ] J'ai une règle explicite de contrôle des comptages.
- [ ] Je peux expliquer pourquoi l'étape ne charge aucune donnée.

- [ ] J'ai réalisé et vérifié le jalon 01. #suivi-ssis-lbd

**Étape suivante :** [[02 - Squelette du projet SSIS|Jalon 02]] après le chapitre 03.
