---
title: "Atelier 09-05 - Ne perdre aucune ligne"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-09]
---

# Atelier 09-05 - Ne perdre aucune ligne

**Durée indicative :** 20 min · **Chapitre :** [[Chapitre 09 - Conditional Split et règles métier]].

## Mission

Donner une destination contrôlable à la sortie par défaut.

## Travail demandé

Renomme la sortie par défaut `Quarantaine`, branche-la sur `dbo.TauxQuarantaine`, puis explique en quoi cette destination protège le suivi de données non prévues.

## Livrable / preuve

Capture de l’éditeur avec sortie par défaut et `SELECT COUNT(*)` de la table.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

La sortie par défaut ne reçoit pas les erreurs techniques : elles ont quitté le flux plus tôt.

</details>

## Critères d'acceptation

- [ ] 0 en quarantaine sur fichier de base ; présence de la branche obligatoire.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 09-05 - Ne perdre aucune ligne]] · [[Chapitre 09 - Conditional Split et règles métier|Retour au cours]]
