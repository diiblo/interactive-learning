---
title: "Atelier 08-04 - Distinguer NULL et chaîne vide"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-08]
---

# Atelier 08-04 - Distinguer NULL et chaîne vide

**Durée indicative :** 20 min · **Chapitre :** [[Chapitre 08 - Derived Column, expressions et NULL]].

## Mission

Expliquer le comportement de NULL avant de comparer des chaînes.

## Travail demandé

Teste les valeurs `NULL`, `""` et `" EUR "` dans une expression de dérivation ou à l’aide de trois colonnes de test ; explique quelle fonction traite chaque cas et pourquoi une valeur vide reste rejetable.

## Livrable / preuve

Un petit tableau « entrée → ISNULL → TRIM/UPPER → résultat » et une conclusion.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

Consulte le réglage `RetainNulls` de la source : un champ vide de CSV n’est pas une preuve universelle de NULL.

</details>

## Critères d'acceptation

- [ ] NULL et chaîne vide deviennent tous deux `""` dans `CodeDeviseNet`, puis échouent au `LEN == 3`.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 08-04 - Distinguer NULL et chaîne vide]] · [[Chapitre 08 - Derived Column, expressions et NULL|Retour au cours]]
