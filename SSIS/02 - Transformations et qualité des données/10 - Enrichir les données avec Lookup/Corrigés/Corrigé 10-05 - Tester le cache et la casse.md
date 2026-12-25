---
title: "Corrigé 10-05 - Tester le cache et la casse"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-10]
---

# Corrigé 10-05 - Tester le cache et la casse

**Exercice :** [[Atelier 10-05 - Tester le cache et la casse]] · **Cours :** [[Chapitre 10 - Enrichir les données avec Lookup]].

## Démarche et réponse attendue

En cache complet, le Lookup effectue une recherche sensible à la casse ; si le flux contient `eur` et que la référence stocke `EUR`, cela peut produire `No Match`. La bonne stratégie est `UPPER(TRIM(...))` avant lookup, comme au CH08, et non l’ajout artificiel d’une ligne de référence `eur`.

## Vérification reproductible

Confirme les métadonnées (Unicode `DT_WSTR`) puis les 6/1 sur le dataset de base.

## Erreur à éviter

Ne pas changer le cache et la normalisation au même moment si l’on veut isoler la cause.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 10-05 - Tester le cache et la casse|Retour à l'atelier]] · [[Chapitre 10 - Enrichir les données avec Lookup|Retour au chapitre]]
