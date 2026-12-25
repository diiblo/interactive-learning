---
title: "Atelier 12-06 - Valider la partie II"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-12]
---

# Atelier 12-06 - Valider la partie II

**Durée indicative :** 35 min · **Cours :** [[Chapitre 12 - Trier, agréger et compter]] · **Progression :** chapitre 12.

## Situation / objectif

Faire un contrôle final de la chaîne CH09→CH12 sans raccourci ni chiffres inventés.

## Manipulations à réaliser

Sur le jeu de base, rejoue CH10, CH11 (après import du contrôle) et CH12 avec les purges ciblées. Lance `04_audit_strict_10_12.sql`, conserve le verdict et rédige un bilan des anomalies : 1 sans référence, 2 absences de rapprochement, 1 écart de valeur.

## Preuve à déposer dans tes notes

Verdict `OK` dans SSMS, traces 6/1, 6/1/1, 6/1/1 et capture des 2 variables 8/3.

<details>
<summary>Indice (après un premier essai)</summary>

Le contrôle final dépend de CH09 (3 et 4 valides) et de la référence sans JPY.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 12-06 - Valider la partie II]] · **Retour :** [[Chapitre 12 - Trier, agréger et compter]]
