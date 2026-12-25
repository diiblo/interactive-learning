---
title: "Corrigé 07-03 - Lire les métadonnées du CSV"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-07]
---

# Corrigé 07-03 - Lire les métadonnées du CSV

**Énoncé :** [[Atelier 07-03 - Lire les métadonnées du CSV]].

## Démarche corrigée

Format délimité, virgule, première ligne avec noms de colonnes ; date et taux **restent texte dans la source**. La ligne 10 contient `TauxMoyen=N/A` et apparaît bien dans l’aperçu. L’option Unicode ne doit pas être cochée pour ce CSV ASCII/UTF-8. La première ligne d’en-tête ne fait pas partie des 12 données.

## Vérification et piège

L’aperçu du Connection Manager ne prouve pas que le package a chargé 12 lignes ; vérifier à l’exécution.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 07-03 - Lire les métadonnées du CSV|Revoir l'atelier]] · [[Chapitre 07 - Comprendre les types de données SSIS|Retour au cours]]
