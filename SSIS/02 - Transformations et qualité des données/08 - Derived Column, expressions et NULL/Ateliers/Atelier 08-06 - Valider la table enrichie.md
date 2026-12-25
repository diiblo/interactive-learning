---
title: "Atelier 08-06 - Valider la table enrichie"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-08]
---

# Atelier 08-06 - Valider la table enrichie

**Durée indicative :** 20 min · **Chapitre :** [[Chapitre 08 - Derived Column, expressions et NULL]].

## Mission

Confirmer que le nettoyage ne fait disparaître aucune ligne convertible.

## Travail demandé

Exécute CH08 avec `TauxEnrichis`/`RejetsTechniques` vidées au préalable, puis regroupe `MotifRejet` dans SQL Server et refais une exécution.

## Livrable / preuve

Tableau des quatre motifs avec nombres et résultat de seconde exécution.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

Requêter `GROUP BY MotifRejet`; ne se satisfaire ni d’un Data Flow vert ni d’un seul COUNT global.

</details>

## Critères d'acceptation

- [ ] 10 enrichies, 2 techniques ; motifs 7 OK, 1 code, 1 taux, 1 canal.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 08-06 - Valider la table enrichie]] · [[Chapitre 08 - Derived Column, expressions et NULL|Retour au cours]]
