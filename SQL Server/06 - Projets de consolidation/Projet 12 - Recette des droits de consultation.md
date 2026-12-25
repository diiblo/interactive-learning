---
title: "Projet 12 — Recette des droits de consultation"
type: projet
parcours: sql-server-lbd
partie: 5
ordre: 12
prerequis: 31
obligatoire: false
tags: [sql-server, consolidation, projet, optionnel]
---

# Projet 12 — Recette des droits de consultation

> [!info] Consolidation facultative
> [[Chapitre 31 - Protéger les données par les rôles et permissions|Chapitre 31]] · [[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Mission :** Évaluer les droits d’un rôle qui ne doit consulter qu’une vue, sans posséder d’accès administrateur.

**Base de travail :** `LBD_GestionCommerciale`. **AdventureWorks2025 reste en lecture seule.**

## Cahier des charges

- Préparer l’utilisateur fictif `LBD_FR23_Lecteur` sans login et son rôle.
- Lister ses appartenances et les permissions explicites du rôle.
- Vérifier qu’aucun droit général d’écriture n’a été ajouté par les scripts.
- Rédiger un protocole d’`EXECUTE AS USER` sur une instance de formation autorisée.
- Expliquer les nuances : `REVOKE` n’est pas identique à `DENY` ; les permissions effectives dépendent des autres chemins d’accès.

## Plan recommandé

1. Exécuter le script 78. 2. Vérifier métadonnées avec le script 79. 3. Tester le cas lecture et une tentative d’écriture dans une table isolée seulement sous supervision. 4. Documenter.

## Recette attendue

Rôle et utilisateur sans login présents. Permission `GRANT SELECT` sur la vue. Aucune création de login serveur ni de mot de passe.

> [!question]- Projet — Travail autonome
> Construis ta propre solution, livre un SQL exécutable et une fiche de recette ; ne consulte la correction qu'une fois le cahier des charges et les tests traités.

> [!tip]- Indice
> Interroge `sys.database_permissions` avant de tenter de changer les droits. Ne teste jamais sur les commandes de référence.

> [!success]- Corrigé expliqué
> ```sql
> SELECT p.name AS Principal,pe.permission_name,pe.state_desc,
>        OBJECT_NAME(pe.major_id) AS Objet
> FROM sys.database_permissions AS pe
> JOIN sys.database_principals AS p ON p.principal_id=pe.grantee_principal_id
> WHERE p.name=N'LBD_FR23_Consultation';
> ```
>
> **Pourquoi :** Ce relevé documente le droit explicitement accordé sur la vue de consultation. Un test réel sous le principal concerné complèterait l’audit des permissions effectives.
>
> **Script complet de référence :** `79 - Projet facultatif audit securite lecture.sql`. Les scénarios doivent être validés avec les résultats SSMS du laboratoire.

**Livrables :** SQL, captures ou sorties, tableau de recette, documentation du périmètre d'écriture.

- [ ] **Projet 12 terminé** : livrables, critères et cas limites vérifiés. #suivi-sql-server-lbd

[[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]
