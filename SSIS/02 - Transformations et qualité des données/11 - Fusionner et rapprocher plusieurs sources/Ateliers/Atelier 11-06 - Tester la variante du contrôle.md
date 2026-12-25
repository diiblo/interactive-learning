---
title: "Atelier 11-06 - Tester la variante du contrôle"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-11]
---

# Atelier 11-06 - Tester la variante du contrôle

**Durée indicative :** 30 min · **Cours :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]] · **Progression :** chapitre 11.

## Situation / objectif

Voir comment un changement de source modifie le nombre d’appariements.

## Manipulations à réaliser

Sur une copie de package, remplace le CSV de contrôle par la variante (elle contient aussi la ligne 9). Purge les deux tables du CH11, importe et rapproche. Reviens ensuite à la source de base.

## Preuve à déposer dans tes notes

Variante : 7 APPARIE, 0 SOURCE_SEULE, 1 CONTROLE_SEUL ; retour base : 6/1/1.

<details>
<summary>Indice (après un premier essai)</summary>

Attention : les deux fichiers ont **7 et 8 lignes** ; l’output final reste de 8 lignes.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 11-06 - Tester la variante du contrôle]] · **Retour :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]]
