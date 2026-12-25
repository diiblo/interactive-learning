---
title: "Atelier 07-04 - Convertir les quatre champs"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-07]
---

# Atelier 07-04 - Convertir les quatre champs

**Durée indicative :** 25 min · **Chapitre :** [[Chapitre 07 - Comprendre les types de données SSIS]].

## Mission

Obtenir quatre nouvelles colonnes typées sans perdre les sources.

## Travail demandé

Ajoute Data Conversion après la source, et produis `LigneI4`, `DateSQL`, `MoyenNum`, `ClotureNum`. Vérifie leurs métadonnées avec l’éditeur, puis mappe la sortie normale vers `TauxConvertis`.

## Livrable / preuve

Capture de la grille Data Conversion avec types, précisions et alias ; capture du mapping OLE DB.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

Chaque colonne convertie doit avoir un alias propre ; les sources texte restent disponibles pour les rejets.

</details>

## Critères d'acceptation

- [ ] Dix lignes passent la conversion pour le CSV de base lorsque les erreurs sont redirigées.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 07-04 - Convertir les quatre champs]] · [[Chapitre 07 - Comprendre les types de données SSIS|Retour au cours]]
