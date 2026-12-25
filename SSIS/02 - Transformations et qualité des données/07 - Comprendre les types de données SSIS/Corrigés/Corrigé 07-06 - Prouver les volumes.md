---
title: "Corrigé 07-06 - Prouver les volumes"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-07]
---

# Corrigé 07-06 - Prouver les volumes

**Énoncé :** [[Atelier 07-06 - Prouver les volumes]].

## Démarche corrigée

Dans `SQL_Preparer07`, `TRUNCATE TABLE dbo.TauxConvertis; TRUNCATE TABLE dbo.RejetsTechniques;`. Après chaque lancement : `SELECT COUNT(*) FROM dbo.TauxConvertis;` donne 10 et `SELECT COUNT(*) FROM dbo.RejetsTechniques;` donne 2. Les lignes 6 (devise vide), 7 (taux négatif) et 12 (canal TEST) sont **techniquement valides**. La répétition donne les mêmes volumes parce que la purge est intentionnelle.

## Vérification et piège

Sans purge, la clé primaire de TauxConvertis peut signaler un doublon au deuxième chargement : ce n’est pas une propriété idempotente automatique de SSIS.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 07-06 - Prouver les volumes|Revoir l'atelier]] · [[Chapitre 07 - Comprendre les types de données SSIS|Retour au cours]]
