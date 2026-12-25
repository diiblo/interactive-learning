---
title: "Atelier 19-04 - Contrôler la copie archive"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-19]
---

# Atelier 19-04 - Contrôler la copie archive

**Durée indicative :** 20–35 min · **Cours :** [[Chapitre 19 - Exécuter des opérations avancées]]

## Situation

Copier un fichier validé, sans écraser les copies existantes.

## Manipulations à réaliser

1. Exécute d’abord le Data Flow et `SQL_VerifierNombre` sur `taux_lot_A.csv`.
2. Configure `SCR_CopierArchive` avec les deux variables d’entrée nécessaires.
3. Implémente `07 - Ressources/19-21 - Automatisation et déploiement/CSharp/ScriptTask_ArchivageCopie.cs` et lance la copie.
4. Relance sans modifier le contenu, puis modifie **une copie de test** portant le même nom dans Archive et constate l’échec.

## Résultat à produire

Archive identique à la source, relance idempotente de la copie, collision divergente rejetée.

## Critères de validation

- [ ] Manipulation réalisée dans Visual Studio/SSDT ou SSMS, ou limite d’environnement documentée.
- [ ] Preuve conservée (résultat SQL, journal SSIS, fichier, capture ou rapport de déploiement).
- [ ] Je peux expliquer le résultat et les risques d'une relance.

**Ne consulte le corrigé qu'après tentative :** [[Corrigé 19-04 - Contrôler la copie archive]] · [[Chapitre 19 - Exécuter des opérations avancées|Retour au cours]].
