---
title: "Corrigé 15-04 - Importer et typer le fichier de base"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-15]
---

# Corrigé 15-04 - Importer et typer le fichier de base

**Énoncé :** [[Atelier 15-04 - Importer et typer le fichier de base]] · **Cours :** [[Chapitre 15 - Paramétrer les projets et les packages]]

## Démarche et correction

Les identifiants attendus sont 1,2,3,4,5,8,9. L’expression Derived Column est `@[$Package::LotId]`.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT Ligne,DateTaux,TauxMoyen FROM dbo.TauxChargementParam WHERE LotId=N'CH15_BASE' ORDER BY Ligne;
```

## Erreur fréquente

Si une valeur convertie ne rentre pas dans la table, vérifier précision et mapping.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 15-04 - Importer et typer le fichier de base|Revenir à l'atelier]] · [[Chapitre 15 - Paramétrer les projets et les packages]]
