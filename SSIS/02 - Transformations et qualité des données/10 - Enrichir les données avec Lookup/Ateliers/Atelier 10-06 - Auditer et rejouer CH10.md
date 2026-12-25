---
title: "Atelier 10-06 - Auditer et rejouer CH10"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-10]
---

# Atelier 10-06 - Auditer et rejouer CH10

**Durée indicative :** 25 min · **Cours :** [[Chapitre 10 - Enrichir les données avec Lookup]] · **Progression :** chapitre 10.

## Situation / objectif

Prouver la conservation des lignes et la répétabilité du traitement.

## Manipulations à réaliser

Lance `03_controles_10_12.sql` après CH10. Exécute une seconde fois, avec la purge préalable. Expérimente JPY référencé (copie) puis rétablis le seed original.

## Preuve à déposer dans tes notes

Deux exécutions donnant 6/1, puis expérience documentée 7/0 et retour à 6/1.

<details>
<summary>Indice (après un premier essai)</summary>

Les TRUNCATE de CH10 ne doivent jamais vider les résultats du chapitre 09.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 10-06 - Auditer et rejouer CH10]] · **Retour :** [[Chapitre 10 - Enrichir les données avec Lookup]]
