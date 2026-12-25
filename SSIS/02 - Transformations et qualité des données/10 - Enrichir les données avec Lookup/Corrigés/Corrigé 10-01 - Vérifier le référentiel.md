---
title: "Corrigé 10-01 - Vérifier le référentiel"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-10]
---

# Corrigé 10-01 - Vérifier le référentiel

**Exercice :** [[Atelier 10-01 - Vérifier le référentiel]] · **Cours :** [[Chapitre 10 - Enrichir les données avec Lookup]].

## Démarche et réponse attendue

La table possède les codes `CAD, CHF, EUR, GBP, USD`, chacun une seule fois ; JPY est absent **volontairement**. Le `PRIMARY KEY(CodeDevise)` interdit les doublons. `SELECT COUNT(*) FROM dbo.RefDevise;` donne **5** dans `SSIS_Lab` après le seed. Ne rajoute pas JPY tout de suite.

## Vérification reproductible

```sql
USE SSIS_Lab;
SELECT CodeDevise,COUNT(*) AS N FROM dbo.RefDevise GROUP BY CodeDevise;
SELECT COUNT(*) AS NbJPY FROM dbo.RefDevise WHERE CodeDevise=N'JPY';
```
Résultat attendu pour `NbJPY` : **0**.

## Erreur à éviter

Ne pas importer la dimension directement dans `AdventureWorksDW2025`.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 10-01 - Vérifier le référentiel|Retour à l'atelier]] · [[Chapitre 10 - Enrichir les données avec Lookup|Retour au chapitre]]
