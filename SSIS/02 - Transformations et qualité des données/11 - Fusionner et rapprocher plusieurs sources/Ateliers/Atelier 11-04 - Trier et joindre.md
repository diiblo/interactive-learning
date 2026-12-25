---
title: "Atelier 11-04 - Trier et joindre"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-11]
---

# Atelier 11-04 - Trier et joindre

**Durée indicative :** 35 min · **Cours :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]] · **Progression :** chapitre 11.

## Situation / objectif

Construire un véritable rapprochement de deux flux triés.

## Manipulations à réaliser

Ajoute `Sort A` sur `LigneSource` et `Sort B` sur `LigneControle` (Ascending, ordre 1), puis `Merge Join` en mode `FULL`. Crée `LigneFinale` et `Statut` et mappe la destination `TauxRapproches`.

## Preuve à déposer dans tes notes

8 lignes ; 6 `APPARIE`, une `SOURCE_SEULE`, une `CONTROLE_SEUL`.

<details>
<summary>Indice (après un premier essai)</summary>

Après Merge Join, les champs d’un côté absent valent NULL ; utilise `ISNULL()`.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 11-04 - Trier et joindre]] · **Retour :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]]
