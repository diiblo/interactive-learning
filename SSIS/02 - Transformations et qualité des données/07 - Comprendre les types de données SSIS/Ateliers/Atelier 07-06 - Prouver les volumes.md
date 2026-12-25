---
title: "Atelier 07-06 - Prouver les volumes"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-07]
---

# Atelier 07-06 - Prouver les volumes

**Durée indicative :** 20 min · **Chapitre :** [[Chapitre 07 - Comprendre les types de données SSIS]].

## Mission

Faire du contrôle de conservation une condition de validation.

## Travail demandé

Exécute `CH07` deux fois avec sa tâche SQL de préparation. Vérifie après chaque essai `COUNT(*)` des deux tables et montre les lignes 6, 7 et 12 dans `TauxConvertis`.

## Livrable / preuve

Deux résultats de comptage successifs et une phrase distinguant rejet métier et technique.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

Avant chaque Data Flow, la tâche Execute SQL vide **les deux tables de CH07** uniquement.

</details>

## Critères d'acceptation

- [ ] Après chaque exécution : 10 + 2 = 12 ; lignes 6, 7, 12 conservées côté convertis.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 07-06 - Prouver les volumes]] · [[Chapitre 07 - Comprendre les types de données SSIS|Retour au cours]]
