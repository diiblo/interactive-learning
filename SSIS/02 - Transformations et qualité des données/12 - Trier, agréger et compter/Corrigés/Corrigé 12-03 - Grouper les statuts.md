---
title: "Corrigé 12-03 - Grouper les statuts"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-12]
---

# Corrigé 12-03 - Grouper les statuts

**Exercice :** [[Atelier 12-03 - Grouper les statuts]] · **Cours :** [[Chapitre 12 - Trier, agréger et compter]].

## Démarche et réponse attendue

L’agrégation par `Statut` génère trois groupes pour la source de base. Configurer `Count(Ligne)`, qui est non-NULL, puis mapper vers SQL `BIGINT`. La destination reçoit les paires (`APPARIE`,6), (`SOURCE_SEULE`,1), (`CONTROLE_SEUL`,1).

## Vérification reproductible

```sql
USE SSIS_Lab;
SELECT Statut,NbLignes FROM dbo.SyntheseStatut ORDER BY Statut;
```

## Erreur à éviter

Ne pas grouper par Ligne : cela ferait une ligne par identifiant.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 12-03 - Grouper les statuts|Retour à l'atelier]] · [[Chapitre 12 - Trier, agréger et compter|Retour au chapitre]]
