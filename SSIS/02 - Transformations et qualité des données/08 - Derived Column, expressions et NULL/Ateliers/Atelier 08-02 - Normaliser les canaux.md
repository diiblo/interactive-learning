---
title: "Atelier 08-02 - Normaliser les canaux"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-08]
---

# Atelier 08-02 - Normaliser les canaux

**Durée indicative :** 20 min · **Chapitre :** [[Chapitre 08 - Derived Column, expressions et NULL]].

## Mission

Rendre insensibles aux espaces et à la casse les codes de provenance.

## Travail demandé

Ajoute `CanalNet` en Unicode via `TRIM` et `UPPER`. Sur une **copie** du package, essaye la variante : ligne 13 contient ` web ` et doit devenir `WEB`.

## Livrable / preuve

Expression et tableau avant/après de trois canaux dont celui de la variante.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

La variante compte 13 données et modifie temporairement les volumes attendus.

</details>

## Critères d'acceptation

- [ ] La ligne 13 de la variante devient `CodeDeviseNet=EUR` et `CanalNet=WEB`.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 08-02 - Normaliser les canaux]] · [[Chapitre 08 - Derived Column, expressions et NULL|Retour au cours]]
