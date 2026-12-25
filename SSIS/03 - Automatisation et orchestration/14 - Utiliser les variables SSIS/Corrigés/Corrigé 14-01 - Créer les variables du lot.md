---
title: "Corrigé 14-01 - Créer les variables du lot"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-14]
---

# Corrigé 14-01 - Créer les variables du lot

**Énoncé :** [[Atelier 14-01 - Créer les variables du lot]] · **Cours :** [[Chapitre 14 - Utiliser les variables SSIS]]

## Démarche et correction

Les variables utilisées par plusieurs tâches sont portées **Package** et non par un Data Flow. `NbLignes` démarre à 0.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT N'CH14_BASE' AS LotAttendu, 0 AS ValeurInitiale;
```

## Erreur fréquente

L’expression de chemin est une String ; le compteur est un Int32.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 14-01 - Créer les variables du lot|Revenir à l'atelier]] · [[Chapitre 14 - Utiliser les variables SSIS]]
