---
title: "Atelier 08-01 - Nettoyer les codes de devise"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-08]
---

# Atelier 08-01 - Nettoyer les codes de devise

**Durée indicative :** 20 min · **Chapitre :** [[Chapitre 08 - Derived Column, expressions et NULL]].

## Mission

Créer une colonne Unicode nettoyée sans modifier la source brute.

## Travail demandé

Dans `DRV_NormaliserTextes`, ajoute `CodeDeviseNet` avec `UPPER`, `TRIM` et traitement explicite d’un éventuel NULL. Vérifie le résultat ligne 6 dans un Data Viewer.

## Livrable / preuve

Expression utilisée, capture de l’alias et valeur de la ligne 6.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

Ne remplace pas `CodeDevise` ; choisir « Add as new column ».

</details>

## Critères d'acceptation

- [ ] La ligne 6 produit une chaîne vide, pas un code de devise fabriqué.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 08-01 - Nettoyer les codes de devise]] · [[Chapitre 08 - Derived Column, expressions et NULL|Retour au cours]]
