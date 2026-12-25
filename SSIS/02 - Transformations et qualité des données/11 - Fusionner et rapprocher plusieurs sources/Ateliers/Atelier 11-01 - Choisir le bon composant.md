---
title: "Atelier 11-01 - Choisir le bon composant"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-11]
---

# Atelier 11-01 - Choisir le bon composant

**Durée indicative :** 20 min · **Cours :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]] · **Progression :** chapitre 11.

## Situation / objectif

Savoir distinguer empiler, fusionner et rapprocher deux jeux de lignes.

## Manipulations à réaliser

Sur papier, compare (A) empiler 6+1 sorties CH10, (B) rapprocher 7 lignes métier et 7 lignes de contrôle. Choisis un composant SSIS pour chaque action et justifie le tri.

## Preuve à déposer dans tes notes

Mini-diagramme avec `Union All`, deux `Sort` et `Merge Join FULL`.

<details>
<summary>Indice (après un premier essai)</summary>

Ne choisis pas `Merge Join` pour simplement remettre bout à bout 6 et 1 lignes.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 11-01 - Choisir le bon composant]] · **Retour :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]]
