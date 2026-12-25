---
title: "Corrigé 10-04 - Conserver les non-correspondances"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-10]
---

# Corrigé 10-04 - Conserver les non-correspondances

**Exercice :** [[Atelier 10-04 - Conserver les non-correspondances]] · **Cours :** [[Chapitre 10 - Enrichir les données avec Lookup]].

## Démarche et réponse attendue

`Redirect rows to no match output` suffit pour conserver JPY sur un chemin normal dédié. Les champs de référence ne sont pas mappés dans la table « sans référence ». Les 7 entrées ressortent, sans modification du référentiel.

## Vérification reproductible

```sql
USE SSIS_Lab;
SELECT Ligne,CodeDeviseNet FROM dbo.TauxSansReference;
```

## Erreur à éviter

Ne pas corriger la donnée de test en supprimant JPY du flux.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 10-04 - Conserver les non-correspondances|Retour à l'atelier]] · [[Chapitre 10 - Enrichir les données avec Lookup|Retour au chapitre]]
