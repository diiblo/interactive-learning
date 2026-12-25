---
title: "Corrigé 11-04 - Trier et joindre"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-11]
---

# Corrigé 11-04 - Trier et joindre

**Exercice :** [[Atelier 11-04 - Trier et joindre]] · **Cours :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]].

## Démarche et réponse attendue

Le FULL conserve la ligne 9 absente du contrôle et la ligne 99 absente de la source. Les expressions Derived Column : `ISNULL(LigneSource) ? LigneControle : LigneSource` et `ISNULL(LigneSource) ? "CONTROLE_SEUL" : (ISNULL(LigneControle) ? "SOURCE_SEULE" : "APPARIE")`. Les colonnes de sortie mappent vers la table SQL, avec `Statut` en Unicode suffisamment long.

## Vérification reproductible

```sql
USE SSIS_Lab;
SELECT Statut,COUNT(*) AS N FROM dbo.TauxRapproches GROUP BY Statut;
```

## Erreur à éviter

Ne pas régler `IsSorted` manuellement à TRUE sur un flux non trié.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 11-04 - Trier et joindre|Retour à l'atelier]] · [[Chapitre 11 - Fusionner et rapprocher plusieurs sources|Retour au chapitre]]
