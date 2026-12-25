---
title: "Atelier 19-06 - Rejouer et auditer le chargement"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-19]
---

# Atelier 19-06 - Rejouer et auditer le chargement

**Durée indicative :** 20–35 min · **Cours :** [[Chapitre 19 - Exécuter des opérations avancées]]

## Situation

Prouver le total et la réexécution sans duplication.

## Manipulations à réaliser

1. Lance une première fois les trois CSV du dossier Entree.
2. Exécute `02_controles_projet03.sql` et relève les résultats.
3. Relance le même package sans modifier les fichiers.
4. Exécute les contrôles à nouveau, compare les `ExecutionId` et les trois archives.

## Résultat à produire

A=7, B=8, C=6, cible totale=21 aux deux exécutions ; ID différent.

## Critères de validation

- [ ] Manipulation réalisée dans Visual Studio/SSDT ou SSMS, ou limite d’environnement documentée.
- [ ] Preuve conservée (résultat SQL, journal SSIS, fichier, capture ou rapport de déploiement).
- [ ] Je peux expliquer le résultat et les risques d'une relance.

**Ne consulte le corrigé qu'après tentative :** [[Corrigé 19-06 - Rejouer et auditer le chargement]] · [[Chapitre 19 - Exécuter des opérations avancées|Retour au cours]].
