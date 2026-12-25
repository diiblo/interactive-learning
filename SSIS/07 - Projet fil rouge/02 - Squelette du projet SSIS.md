---
title: "Jalon 02 — Préparer le squelette du projet SSIS"
type: jalon
parcours: ssis-lbd
partie: 1
ordre: 2
obligatoire: true
tags: [ssis, learning-by-doing, adventureworksdw2025]
---

# Jalon 02 — Préparer le squelette du projet SSIS

[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 03 - Créer et organiser son premier projet SSIS|Chapitre 03]]

**Déblocage :** après le chapitre 03. **Prérequis :** environnement fonctionnel, projet SSIS, package `.dtsx`, propriétés de projet, Connection Manager.

## Commande de la responsable BI

> « Le projet d'intégration de devises doit maintenant être réouvrable par un autre membre de l'équipe. Prépare l'ossature du projet, sans charger les données tant que les règles et transformations ne sont pas enseignées. »

**Livrable local :** une solution Visual Studio, un projet `Atelier_ETL_AdventureWorksDW`, un package `00_Diagnostic_Environnement.dtsx` et une connexion nommée `CM_AdventureWorksDW_Lecture`. Produis une fiche Markdown d'installation (noms et versions, sans secrets).

### Grille de recette

| Vérification | Résultat observé |
|---|---|
| Le projet SSIS est identifiable dans Solution Explorer | À renseigner |
| Le package s'ouvre graphiquement et porte le bon nom | À renseigner |
| TargetServerVersion a été consulté | À renseigner |
| La connexion vers `AdventureWorksDW2025` se teste | À renseigner |
| Après fermeture, la solution s'ouvre de nouveau | À renseigner |

> [!tip]- Indice
> Une description explicite du package et un chemin de projet stable évitent les malentendus. Ne crée pas de Data Flow Task non configurée dans ce jalon.

> [!success]- Procédure de référence
> 1. Créer **Integration Services Project** nommé `Atelier_ETL_AdventureWorksDW`.
> 2. Renommer/créer le package `00_Diagnostic_Environnement.dtsx`.
> 3. Vérifier la **version cible** dans les propriétés du projet.
> 4. Créer une **connexion OLE DB** vers `AdventureWorksDW2025` et la tester ; ne pas écrire dans la base.
> 5. Enregistrer, fermer puis rouvrir la solution et documenter la preuve de persistance.
>
> **Pourquoi :** un projet réouvrable et des prérequis vérifiés sont un jalon vérifiable. Un package vide n'est **pas** encore un ETL ; le chargement des devises sera réalisé au chapitre 04.

- [ ] J'ai fourni les observations réellement obtenues sur mon PC.
- [ ] Je n'ai inséré aucune donnée dans `AdventureWorksDW2025`.
- [ ] J'ai réussi à rouvrir la solution sans reconstruire le projet.

- [ ] J'ai réalisé et vérifié le jalon 02. #suivi-ssis-lbd
