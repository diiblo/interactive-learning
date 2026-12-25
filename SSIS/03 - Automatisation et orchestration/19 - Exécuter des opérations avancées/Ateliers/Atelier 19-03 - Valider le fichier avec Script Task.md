---
title: "Atelier 19-03 - Valider le fichier avec Script Task"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-19]
---

# Atelier 19-03 - Valider le fichier avec Script Task

**Durée indicative :** 20–35 min · **Cours :** [[Chapitre 19 - Exécuter des opérations avancées]]

## Situation

Refuser un fichier inattendu avant de modifier SQL.

## Manipulations à réaliser

1. Ajoute un Script Task `SCR_ControleFichier` en tête du Foreach.
2. Configure `User::FichierCourant` et `User::DossierEntree` en `ReadOnlyVariables`.
3. Implémente `07 - Ressources/19-21 - Automatisation et déploiement/CSharp/ScriptTask_ControleFichier.cs`.
4. Teste avec `taux_lot_A.csv` puis un nom hors répertoire et note le statut obtenu.

## Résultat à produire

A réussit ; un fichier hors répertoire est refusé sans purger de lignes.

## Critères de validation

- [ ] Manipulation réalisée dans Visual Studio/SSDT ou SSMS, ou limite d’environnement documentée.
- [ ] Preuve conservée (résultat SQL, journal SSIS, fichier, capture ou rapport de déploiement).
- [ ] Je peux expliquer le résultat et les risques d'une relance.

**Ne consulte le corrigé qu'après tentative :** [[Corrigé 19-03 - Valider le fichier avec Script Task]] · [[Chapitre 19 - Exécuter des opérations avancées|Retour au cours]].
