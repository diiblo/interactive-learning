---
title: "Atelier 07-03 - Lire les métadonnées du CSV"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-07]
---

# Atelier 07-03 - Lire les métadonnées du CSV

**Durée indicative :** 20 min · **Chapitre :** [[Chapitre 07 - Comprendre les types de données SSIS]].

## Mission

Éviter les erreurs de séparateur, d’encodage et de colonne d’en-tête.

## Travail demandé

Configure Flat File Source sur `taux_change_07_09.csv`. Vérifie six colonnes, l’en-tête ignorée comme donnée, les longueurs `DT_STR` et montre un aperçu de la ligne 10.

## Livrable / preuve

La liste des six colonnes avec longueurs, une capture Columns / Advanced et l’explication du point décimal.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

Si tu vois une seule colonne, change le délimiteur. Si `Ligne` commence par le texte `Ligne`, l’en-tête n’est pas configurée.

</details>

## Critères d'acceptation

- [ ] La source présente douze données et six champs, sans colonne supplémentaire.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 07-03 - Lire les métadonnées du CSV]] · [[Chapitre 07 - Comprendre les types de données SSIS|Retour au cours]]
