---
title: "Projet facultatif 01 — Auditer un poste de développement SSIS"
type: projet
parcours: ssis-lbd
partie: 1
ordre: 1
obligatoire: false
tags: [ssis, learning-by-doing, adventureworksdw2025]
---

# Projet facultatif 01 — Auditer un poste de développement SSIS

[[00 - Accueil|Accueil]] · [[01 - Tableau de bord|Progression]]

**Déblocage :** après le chapitre 03. **Durée indicative :** 60 à 90 minutes. **But :** construire un diagnostic reproductible de la configuration d'un poste SSIS.

## Scénario

Un collègue a installé SQL Server et SSMS, mais ne retrouve pas le modèle SSIS dans Visual Studio. Tu dois distinguer la disponibilité du moteur, l'installation d'Integration Services, les composants du concepteur et la restauration de la base DW. **Aucune élévation de privilège ni réinstallation automatique n'est demandée.**

### Cahier des charges

1. Rédiger un inventaire des composants requis et de leurs rôles.
2. Préparer une procédure de diagnostic pour « aucun modèle SSIS » et une autre pour « base AdventureWorksDW2025 introuvable ».
3. Exécuter les requêtes **en lecture seule** du guide de laboratoire si un serveur est disponible ; enregistrer les résultats réels ou indiquer explicitement « non testé ».
4. Définir une grille de réussite comprenant au moins six vérifications observables.
5. Présenter un plan de remédiation **non destructif**, avec un ordre de priorité et une source Microsoft pertinente par anomalie.

> [!tip]- Indice
> Une installation SSIS se décompose en plusieurs couches indépendantes. Distingue toujours le moteur SQL, le runtime SSIS, SSDT, l'extension SSIS et les données DW.

> [!success]- Exemple de rapport attendu
> **Moteur SQL :** requête version réussie, preuve enregistrée (ou non testé). **SSIS runtime :** installation de la fonctionnalité confirmée ou non. **Concepteur :** modèle *Integration Services Project* visible ou absent. **DW :** base visible et deux tables consultables. **Correction proposée :** ne pas réinstaller le moteur SQL si seul le modèle de Visual Studio est manquant ; vérifier l'extension Microsoft compatible, puis redémarrer Visual Studio. **Protection :** aucun secret ni changement de base en production.
>
> Cette solution est un **cadre de compte rendu** et non une affirmation sur ta machine : seules tes propres observations permettent de cocher les contrôles.

- [ ] Mon rapport distingue au moins cinq composants et six contrôles.
- [ ] J'ai indiqué clairement les tests non effectués et leurs raisons.

- [ ] J'ai terminé le projet facultatif 01. #suivi-ssis-lbd
