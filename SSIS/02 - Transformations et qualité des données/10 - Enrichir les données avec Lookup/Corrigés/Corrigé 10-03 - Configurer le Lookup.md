---
title: "Corrigé 10-03 - Configurer le Lookup"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-10]
---

# Corrigé 10-03 - Configurer le Lookup

**Exercice :** [[Atelier 10-03 - Configurer le Lookup]] · **Cours :** [[Chapitre 10 - Enrichir les données avec Lookup]].

## Démarche et réponse attendue

Configurer la correspondance exacte `CodeDeviseNet` ↔ `CodeDevise`; `Lookup Match Output` vers les 8 colonnes SQL (`Ligne`, `CodeDeviseNet`, `DateTaux`, `TauxMoyen`, `TauxCloture`, `CanalNet`, `FamilleDevise`, `LibelleDevise`). Les 6 lignes trouvées sont 1,2,3,4,5,9. La ligne 8 sort du chemin Match.

## Vérification reproductible

```sql
USE SSIS_Lab;
SELECT Ligne,CodeDeviseNet,LibelleDevise FROM dbo.TauxAvecReference ORDER BY Ligne;
```

## Erreur à éviter

Un Lookup peut échouer dès JPY si « redirect no match » n’est pas configuré.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 10-03 - Configurer le Lookup|Retour à l'atelier]] · [[Chapitre 10 - Enrichir les données avec Lookup|Retour au chapitre]]
