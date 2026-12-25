---
title: "Corrigé 11-05 - Diagnostiquer les écarts"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-11]
---

# Corrigé 11-05 - Diagnostiquer les écarts

**Exercice :** [[Atelier 11-05 - Diagnostiquer les écarts]] · **Cours :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]].

## Démarche et réponse attendue

Le rapprochement trouve 6 clés communes ; seules les valeurs de la ligne 3 divergent (`1.1200` vs `1.1190`). Les lignes 9 et 99 ne doivent pas être traitées comme des taux égaux à zéro : l’une des colonnes est **NULL**. L’écart n’est calculé que pour les clés communes.

## Vérification reproductible

```sql
USE SSIS_Lab;
SELECT Ligne,Statut,ABS(TauxSource-TauxControle) AS Ecart
FROM dbo.TauxRapproches ORDER BY Ligne;
```

## Erreur à éviter

Ne pas remplacer les NULL de correspondance absente par 0 avant le diagnostic.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 11-05 - Diagnostiquer les écarts|Retour à l'atelier]] · [[Chapitre 11 - Fusionner et rapprocher plusieurs sources|Retour au chapitre]]
