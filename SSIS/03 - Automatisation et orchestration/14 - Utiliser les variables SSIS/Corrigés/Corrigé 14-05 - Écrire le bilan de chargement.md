---
title: "Corrigé 14-05 - Écrire le bilan de chargement"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-14]
---

# Corrigé 14-05 - Écrire le bilan de chargement

**Énoncé :** [[Atelier 14-05 - Écrire le bilan de chargement]] · **Cours :** [[Chapitre 14 - Utiliser les variables SSIS]]

## Démarche et correction

Les marqueurs OLE DB sont positionnels : 0 pour LotId, 1 pour compteur. La tâche ne doit s’exécuter qu’après la réussite du Data Flow.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT LotId,Chapitre,NbChargees FROM dbo.BilanExecutionLot WHERE LotId=N'CH14_BASE';
```

## Erreur fréquente

Utiliser le marqueur 1 pour le premier paramètre crée un décalage.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 14-05 - Écrire le bilan de chargement|Revenir à l'atelier]] · [[Chapitre 14 - Utiliser les variables SSIS]]
