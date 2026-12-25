---
title: "Corrigé 11-01 - Choisir le bon composant"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-11]
---

# Corrigé 11-01 - Choisir le bon composant

**Exercice :** [[Atelier 11-01 - Choisir le bon composant]] · **Cours :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]].

## Démarche et réponse attendue

A : `Union All` empile 6+1 lignes et ne nécessite pas d’entrée triée. B : `Merge Join` réalise un rapprochement sur `Ligne`, exige deux flux triés sur des clés de même type. `Merge` serait utile pour fusionner deux **ensembles déjà triés** sans rapprochement de valeurs.

## Vérification reproductible

Diagramme : `6+1 -> Union All -> Sort A`, `7 contrôle -> Sort B`, puis les deux vers `Merge Join`.

## Erreur à éviter

UNION (sans ALL) est différent : il peut retirer les doublons en SQL.

> Les valeurs numériques attendues sont déduites des fichiers d'exercice fournis. Elles doivent être **confirmées sur ton instance SQL Server** ; aucune exécution SSIS réelle n'est prétendue ici.

[[Atelier 11-01 - Choisir le bon composant|Retour à l'atelier]] · [[Chapitre 11 - Fusionner et rapprocher plusieurs sources|Retour au chapitre]]
