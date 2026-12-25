---
title: "Corrigé 11-03 - Réunir les sorties Lookup"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-11]
---

# Corrigé 11-03 - Réunir les sorties Lookup

**Exercice :** [[Atelier 11-03 - Réunir les sorties Lookup]] · **Cours :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]].

## Démarche et réponse attendue

Les 6 lignes avec référence plus la ligne 8 sans référence produisent 7 lignes `LigneSource,TauxSource`. Dans l’éditeur Union All, mappe explicitement les deux `LigneSource` vers une colonne de sortie identique, puis les deux `TauxSource` vers une autre.

## Vérification reproductible

Compare à la requête `CH11 SOURCE A` de `06_source_commune_exemples.sql` : `COUNT(*)=7`.

## Erreur à éviter

Le `Union All` ne remplace pas le `Lookup`, qui a été exécuté au chapitre précédent.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 11-03 - Réunir les sorties Lookup|Retour à l'atelier]] · [[Chapitre 11 - Fusionner et rapprocher plusieurs sources|Retour au chapitre]]
