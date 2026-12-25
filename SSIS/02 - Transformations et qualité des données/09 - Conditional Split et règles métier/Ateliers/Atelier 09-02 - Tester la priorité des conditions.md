---
title: "Atelier 09-02 - Tester la priorité des conditions"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-09]
---

# Atelier 09-02 - Tester la priorité des conditions

**Durée indicative :** 20 min · **Chapitre :** [[Chapitre 09 - Conditional Split et règles métier]].

## Mission

Montrer que l’ordre d’un Conditional Split a un effet observable.

## Travail demandé

Sur une copie de CH09, crée temporairement une sortie en tête avec `CanalNet == "WEB"` nommée `WEB_TropLarge`. Relie-la **pour cet essai uniquement** à `TauxQuarantaine` et mesure où se retrouve la ligne 6. Supprime ensuite cette règle d’essai et rétablis les règles de référence.

## Livrable / preuve

Hypothèse, observation et copie des règles remises dans le bon ordre.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

La ligne 6 possède `CanalNet=WEB` mais `MotifRejet=CODE_INVALIDE`.

</details>

## Critères d'acceptation

- [ ] La copie expérimentale route d’abord la ligne 6 vers WEB_TropLarge, puis la version corrigée vers RejetsMetier.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 09-02 - Tester la priorité des conditions]] · [[Chapitre 09 - Conditional Split et règles métier|Retour au cours]]
