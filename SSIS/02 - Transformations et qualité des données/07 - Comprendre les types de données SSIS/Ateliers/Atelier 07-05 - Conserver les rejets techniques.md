---
title: "Atelier 07-05 - Conserver les rejets techniques"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-07]
---

# Atelier 07-05 - Conserver les rejets techniques

**Durée indicative :** 25 min · **Chapitre :** [[Chapitre 07 - Comprendre les types de données SSIS]].

## Mission

Conserver le contexte exact des lignes dont une conversion échoue.

## Travail demandé

Branche la sortie rouge de Data Conversion sur `RejetsTechniques`. Charge le CSV de base et retrouve `ErrorCode`, `ErrorColumn`, valeurs d’origine et numéros de ligne 10/11.

## Livrable / preuve

Un SELECT des lignes rejetées et une explication « N/A » vs date invalide.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

Mappe les colonnes **d’origine**, pas les résultats numériques partiels de conversion.

</details>

## Critères d'acceptation

- [ ] Deux lignes présentes en rejets techniques, identifiées 10 et 11.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 07-05 - Conserver les rejets techniques]] · [[Chapitre 07 - Comprendre les types de données SSIS|Retour au cours]]
