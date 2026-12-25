---
title: "Atelier 10-05 - Tester le cache et la casse"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-10]
---

# Atelier 10-05 - Tester le cache et la casse

**Durée indicative :** 25 min · **Cours :** [[Chapitre 10 - Enrichir les données avec Lookup]] · **Progression :** chapitre 10.

## Situation / objectif

Découvrir les hypothèses de la recherche en cache complet.

## Manipulations à réaliser

Sur une copie du package, compare un code normalisé `EUR` et un code de casse différente `eur`. Rappelle les transformations de CH08. Répare le cas par normalisation, puis remets le package original.

## Preuve à déposer dans tes notes

Courte explication du comportement `Full cache` et capture montrant le retour au résultat 6/1.

<details>
<summary>Indice (après un premier essai)</summary>

Le cache complet ne suit pas nécessairement les règles de comparaison de la collation SQL Server.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 10-05 - Tester le cache et la casse]] · **Retour :** [[Chapitre 10 - Enrichir les données avec Lookup]]
