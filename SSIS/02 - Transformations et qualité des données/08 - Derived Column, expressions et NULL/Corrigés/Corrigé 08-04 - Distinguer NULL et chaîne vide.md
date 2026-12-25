---
title: "Corrigé 08-04 - Distinguer NULL et chaîne vide"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-08]
---

# Corrigé 08-04 - Distinguer NULL et chaîne vide

**Énoncé :** [[Atelier 08-04 - Distinguer NULL et chaîne vide]].

## Démarche corrigée

Sur une colonne NULL, `ISNULL(CodeDevise)` rend vrai ; sur une chaîne vide `""`, il rend faux ; la normalisation choisie produit `""` pour les deux. `UPPER(TRIM(" EUR "))` donne `EUR`. Le test suivant doit rejeter `LEN(CodeDeviseNet) != 3`. L’objectif n’est pas de remplir arbitrairement une devise manquante.

## Vérification et piège

En SSIS, `ISNULL` est une fonction (`ISNULL(Colonne)`), pas la syntaxe SQL `IS NULL`.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 08-04 - Distinguer NULL et chaîne vide|Revoir l'atelier]] · [[Chapitre 08 - Derived Column, expressions et NULL|Retour au cours]]
