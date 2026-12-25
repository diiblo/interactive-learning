---
title: "Atelier 08-03 - Calculer les écarts"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-08]
---

# Atelier 08-03 - Calculer les écarts

**Durée indicative :** 20 min · **Chapitre :** [[Chapitre 08 - Derived Column, expressions et NULL]].

## Mission

Créer un écart numérique cohérent avec la précision financière du scénario.

## Travail demandé

Dans un **deuxième** Derived Column, ajoute `EcartTaux = ClotureNum - MoyenNum`, explicitement converti en `DT_NUMERIC(12,4)`. Vérifie les signes pour les lignes 1 et 3.

## Livrable / preuve

Expression et requête SQL montrant les deux résultats exacts.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

Ne fais pas un calcul sur `TauxCloture` et `TauxMoyen` d’origine : ce sont des textes.

</details>

## Critères d'acceptation

- [ ] Ligne 1 : `0.0010` ; ligne 3 : `-0.0100`.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 08-03 - Calculer les écarts]] · [[Chapitre 08 - Derived Column, expressions et NULL|Retour au cours]]
