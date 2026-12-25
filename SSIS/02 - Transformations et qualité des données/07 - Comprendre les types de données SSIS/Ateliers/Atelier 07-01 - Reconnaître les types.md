---
title: "Atelier 07-01 - Reconnaître les types"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-07]
---

# Atelier 07-01 - Reconnaître les types

**Durée indicative :** 15 min · **Chapitre :** [[Chapitre 07 - Comprendre les types de données SSIS]].

## Mission

Établir le contrat des six champs CSV et des quatre conversions SSIS sans ouvrir l’éditeur de conversion.

## Travail demandé

Sur papier ou dans une note, complète le tableau « source texte → type de sortie SSIS → colonne SQL ». Explique pourquoi `DT_NUMERIC(12,4)` est adapté et pourquoi `DT_WSTR` n’est pas identique à `DT_STR`.

## Livrable / preuve

Un tableau 6 lignes précisant `DT_STR` pour les entrées, `DT_I4`, `DT_DBDATE`, `DT_NUMERIC(12,4)` pour les sorties concernées et les noms d’alias.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

Ne confonds pas le type des octets lus et celui de la colonne SQL de destination.

</details>

## Critères d'acceptation

- [ ] Tu identifies `LigneI4`, `DateSQL`, `MoyenNum`, `ClotureNum` et peux expliquer la page de codes.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 07-01 - Reconnaître les types]] · [[Chapitre 07 - Comprendre les types de données SSIS|Retour au cours]]
