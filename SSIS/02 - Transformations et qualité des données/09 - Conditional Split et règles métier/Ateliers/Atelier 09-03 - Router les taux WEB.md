---
title: "Atelier 09-03 - Router les taux WEB"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-09]
---

# Atelier 09-03 - Router les taux WEB

**Durée indicative :** 20 min · **Chapitre :** [[Chapitre 09 - Conditional Split et règles métier]].

## Mission

Construire la branche de données valides issues du canal WEB.

## Travail demandé

Configure la deuxième sortie `ValidesWeb`, branche-la à `dbo.TauxValidesWeb`, puis prouve le nombre et l’identité des lignes.

## Livrable / preuve

Expression et `SELECT Ligne, CodeDeviseNet, CanalNet` de cette table.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

La condition doit contenir explicitement `MotifRejet == "OK"`.

</details>

## Critères d'acceptation

- [ ] Lignes 1, 4 et 5 ; volume 3.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 09-03 - Router les taux WEB]] · [[Chapitre 09 - Conditional Split et règles métier|Retour au cours]]
