---
title: "Corrigé 17-02 - Mapper le fichier courant"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-17]
---

# Corrigé 17-02 - Mapper le fichier courant

**Énoncé :** [[Atelier 17-02 - Mapper le fichier courant]] · **Cours :** [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]

## Démarche et correction

Le mapping de **l'index 0** fournit à `User::FichierCourant` un chemin de type `C:\SSIS-Lab\16-18\Entree\taux_lot_A.csv` (l'ordre peut varier). Un chemin court du type `taux_lot_A.csv` signale une option `Name only` plutôt que `Fully qualified`. La variable doit être visible depuis l'expression du Connection Manager.

## Vérification

**Preuve :** chemin Windows complet constaté et variable mappée à l'index 0.

## Diagnostic si le résultat diffère

Inspecter successivement : fichier réellement lu, variables dans la bonne portée, expression du Connection Manager, mappages OLE DB, tâche exécutée et résultats SQL. Ne pas marquer l'atelier validé en cas de résultat différent sans avoir identifié la cause.

[[Atelier 17-02 - Mapper le fichier courant|Revenir à l’atelier]] · [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach|Retour au cours]]
