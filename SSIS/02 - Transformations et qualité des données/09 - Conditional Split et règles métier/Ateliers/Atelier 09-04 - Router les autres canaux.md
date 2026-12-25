---
title: "Atelier 09-04 - Router les autres canaux"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-09]
---

# Atelier 09-04 - Router les autres canaux

**Durée indicative :** 20 min · **Chapitre :** [[Chapitre 09 - Conditional Split et règles métier]].

## Mission

Regrouper API et PARTNER dans une branche alternative explicitement valide.

## Travail demandé

Configure `ValidesAutres` avec API ou PARTNER et `MotifRejet=OK`, mappe dans `dbo.TauxValidesAutres`, puis compare la répartition par canal.

## Livrable / preuve

Expression et regroupement SQL `GROUP BY CanalNet`.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

Ne pas classer `TEST` avec API/PARTNER simplement parce que ce n’est pas WEB.

</details>

## Critères d'acceptation

- [ ] Lignes 2, 3, 8, 9 : API=3 et PARTNER=1.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 09-04 - Router les autres canaux]] · [[Chapitre 09 - Conditional Split et règles métier|Retour au cours]]
