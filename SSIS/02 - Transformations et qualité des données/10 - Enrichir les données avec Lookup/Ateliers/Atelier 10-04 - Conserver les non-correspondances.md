---
title: "Atelier 10-04 - Conserver les non-correspondances"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-10]
---

# Atelier 10-04 - Conserver les non-correspondances

**Durée indicative :** 20 min · **Cours :** [[Chapitre 10 - Enrichir les données avec Lookup]] · **Progression :** chapitre 10.

## Situation / objectif

Distinguer un code non référencé d’une erreur technique.

## Manipulations à réaliser

Relie `Lookup No Match Output` à la destination `TauxSansReference`; mappe les six colonnes de base. Relance le package après purge ciblée des deux destinations CH10.

## Preuve à déposer dans tes notes

1 ligne dans `TauxSansReference` : `Ligne=8`, `CodeDeviseNet=JPY`; bilan 6+1=7.

<details>
<summary>Indice (après un premier essai)</summary>

La sortie « No Match » n’est pas le chemin rouge de Data Conversion.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 10-04 - Conserver les non-correspondances]] · **Retour :** [[Chapitre 10 - Enrichir les données avec Lookup]]
