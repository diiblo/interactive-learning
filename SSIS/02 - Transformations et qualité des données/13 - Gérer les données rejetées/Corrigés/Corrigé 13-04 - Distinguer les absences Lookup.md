---
title: "Corrigé 13-04 - Distinguer les absences Lookup"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-13]
---

# Corrigé 13-04 - Distinguer les absences Lookup

**Énoncé :** [[Atelier 13-04 - Distinguer les absences Lookup]] · **Cours :** [[Chapitre 13 - Gérer les données rejetées]]

## Démarche et correction

La ligne 8 porte JPY, valide dans le flux ; le référentiel `RefDevise` de 5 codes ne contient pas JPY. `No Match` n’est pas l’erreur rouge de conversion.

## Vérification SQL

Dans SSMS connecté à l'instance **SSIS_Lab** :

```sql
USE SSIS_Lab;
SELECT Ligne,CodeDeviseNet FROM dbo.TauxSansReference ORDER BY Ligne;
```

## Erreur fréquente

Ne pas corriger artificiellement JPY en EUR pour « faire passer » le flux.

**Important :** le résultat annoncé correspond aux données fictives livrées. Il doit être confirmé par ton propre package et tes propres requêtes. Aucun package SSIS réel n'a été exécuté pour ce corrigé.

[[Atelier 13-04 - Distinguer les absences Lookup|Revenir à l'atelier]] · [[Chapitre 13 - Gérer les données rejetées]]
