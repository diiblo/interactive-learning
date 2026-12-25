---
title: "Corrigé 15-03 - Paramétrer la connexion CSV"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-15]
---

# Corrigé 15-03 - Paramétrer la connexion CSV

**Énoncé :** [[Atelier 15-03 - Paramétrer la connexion CSV]] · **Cours :** [[Chapitre 15 - Paramétrer les projets et les packages]]

## Démarche et correction

L’expression doit être placée sur `ConnectionString` du **Connection Manager** ; le chemin attendu est `C:\SSIS-Lab\taux_valides_13_15.csv`.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT N'taux_valides_13_15.csv' AS FichierAttendu;
```

## Erreur fréquente

Ne pas confondre le chemin de fichier avec la propriété Name du manager.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 15-03 - Paramétrer la connexion CSV|Revenir à l'atelier]] · [[Chapitre 15 - Paramétrer les projets et les packages]]
