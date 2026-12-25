---
title: "Corrigé 11-02 - Charger le contrôle CSV"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-11]
---

# Corrigé 11-02 - Charger le contrôle CSV

**Exercice :** [[Atelier 11-02 - Charger le contrôle CSV]] · **Cours :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]].

## Démarche et réponse attendue

Importer avec première ligne d’en-tête, virgule, `.` décimal ; convertir les deux colonnes puis mapper vers `dbo.ControleTauxExterne`. Les 7 identifiants sont distincts. La ligne 99 existe uniquement côté contrôle et doit être conservée.

## Vérification reproductible

```sql
USE SSIS_Lab;
SELECT Ligne,TauxControle FROM dbo.ControleTauxExterne ORDER BY Ligne;
```

## Erreur à éviter

Ne pas laisser les 7 lignes de la précédente exécution lors d’un nouvel import.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 11-02 - Charger le contrôle CSV|Retour à l'atelier]] · [[Chapitre 11 - Fusionner et rapprocher plusieurs sources|Retour au chapitre]]
