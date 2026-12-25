---
title: "Atelier 09-06 - Auditer le chargement et la variante"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-09]
---

# Atelier 09-06 - Auditer le chargement et la variante

**Durée indicative :** 30 min · **Chapitre :** [[Chapitre 09 - Conditional Split et règles métier]].

## Mission

Vérifier la conservation et l’effet de la normalisation sur un jeu de données nouveau.

## Travail demandé

Exécute CH09 sur le fichier de base, lance `03_audit_ch09.sql`, puis teste en copie la variante de 13 lignes ; explique les différences, remets le CSV de base et relance.

## Livrable / preuve

Deux tableaux de cinq volumes, résultat du test d’unicité et explication de la ligne 13.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

L’audit écrit pour le fichier de base annonce volontairement `ECART A ANALYSER` sur la variante ; c’est normal.

</details>

## Critères d'acceptation

- [ ] Base : 3/4/3/0/2 = 12 ; variante : 4/4/3/0/2 = 13 ; aucun numéro double.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 09-06 - Auditer le chargement et la variante]] · [[Chapitre 09 - Conditional Split et règles métier|Retour au cours]]
