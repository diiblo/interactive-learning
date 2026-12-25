---
title: "Corrigé 15-01 - Choisir les bonnes portées"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-15]
---

# Corrigé 15-01 - Choisir les bonnes portées

**Énoncé :** [[Atelier 15-01 - Choisir les bonnes portées]] · **Cours :** [[Chapitre 15 - Paramétrer les projets et les packages]]

## Démarche et correction

Project.params : DossierEntree ; Package Parameters : NomFichier et LotId ; Variables : compteur Row Count Int32. Les paramètres sont des entrées, le compteur un état d’exécution.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT N'CH15_BASE' AS LotTest, 7 AS NombreAttendu;
```

## Erreur fréquente

Ne pas utiliser un paramètre pour stocker le nombre de lignes calculé en cours d’exécution.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 15-01 - Choisir les bonnes portées|Revenir à l'atelier]] · [[Chapitre 15 - Paramétrer les projets et les packages]]
