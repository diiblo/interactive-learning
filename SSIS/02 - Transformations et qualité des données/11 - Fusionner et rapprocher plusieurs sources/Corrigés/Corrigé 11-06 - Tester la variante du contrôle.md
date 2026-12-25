---
title: "Corrigé 11-06 - Tester la variante du contrôle"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-11]
---

# Corrigé 11-06 - Tester la variante du contrôle

**Exercice :** [[Atelier 11-06 - Tester la variante du contrôle]] · **Cours :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]].

## Démarche et réponse attendue

Le contrôle **variante** contient `1,2,3,4,5,8,9,99` (8 lignes), source métier 7 ; full join produit toujours 8 clés distinctes. Statuts : APPARIE=7, CONTROLE_SEUL=1 (99), SOURCE_SEULE=0. Après retour au CSV 7 lignes : 6/1/1. Pense à relancer 12 après restauration si tu avais déjà fait la synthèse.

## Vérification reproductible

```sql
USE SSIS_Lab;
SELECT Statut,COUNT(*) FROM dbo.TauxRapproches GROUP BY Statut;
```

## Erreur à éviter

La variante n’est pas l’état à utiliser pour l’audit strict.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 11-06 - Tester la variante du contrôle|Retour à l'atelier]] · [[Chapitre 11 - Fusionner et rapprocher plusieurs sources|Retour au chapitre]]
