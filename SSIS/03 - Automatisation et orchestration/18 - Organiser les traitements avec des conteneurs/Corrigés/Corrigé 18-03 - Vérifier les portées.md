---
title: "Corrigé 18-03 - Vérifier les portées"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-18]
---

# Corrigé 18-03 - Vérifier les portées

**Énoncé :** [[Atelier 18-03 - Vérifier les portées]] · **Cours :** [[Chapitre 18 - Organiser les traitements avec des conteneurs]]

## Démarche et correction

Une variable de portée package est visible dans les conteneurs enfants. Une variable définie dans `SEQ_PreparerEtImporter` **n'est pas visible** de son conteneur frère `SEQ_VerifierEtJournaliser`. Le package doit pouvoir lire les deux variables pour charger et auditer un même fichier.

## Vérification

**Preuve :** capture des colonnes `Name`, `Scope`, `Data type` pour les deux variables.

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 18-03 - Vérifier les portées|Revenir à l’atelier]] · [[Chapitre 18 - Organiser les traitements avec des conteneurs|Retour au cours]]
