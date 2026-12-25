---
title: "Corrigé 10-02 - Lire les sept lignes"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-10]
---

# Corrigé 10-02 - Lire les sept lignes

**Exercice :** [[Atelier 10-02 - Lire les sept lignes]] · **Cours :** [[Chapitre 10 - Enrichir les données avec Lookup]].

## Démarche et réponse attendue

La requête est le bloc `CH10` de `06_source_commune_exemples.sql`. Elle renvoie 7 lignes, sans `6,7,10,11,12` (déjà rejetées au CH09). Résultat source ordonné facultativement pour vérification SQL : 1,2,3,4,5,8,9.

## Vérification reproductible

```sql
USE SSIS_Lab;
SELECT Ligne FROM dbo.TauxValidesWeb UNION ALL
SELECT Ligne FROM dbo.TauxValidesAutres ORDER BY Ligne;
```

## Erreur à éviter

Si tu obtiens zéro ligne, rejoue CH09 avec le CSV de base avant CH10.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 10-02 - Lire les sept lignes|Retour à l'atelier]] · [[Chapitre 10 - Enrichir les données avec Lookup|Retour au chapitre]]
