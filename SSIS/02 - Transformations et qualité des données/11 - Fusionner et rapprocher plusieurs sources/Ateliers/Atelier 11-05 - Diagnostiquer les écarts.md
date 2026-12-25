---
title: "Atelier 11-05 - Diagnostiquer les écarts"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-11]
---

# Atelier 11-05 - Diagnostiquer les écarts

**Durée indicative :** 25 min · **Cours :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]] · **Progression :** chapitre 11.

## Situation / objectif

Séparer une absence de correspondance d’une valeur de contrôle divergente.

## Manipulations à réaliser

Cherche les identifiants non appariés et calcule `ABS(TauxSource-TauxControle)` uniquement pour `APPARIE`. Documente les trois cas importants.

## Preuve à déposer dans tes notes

Ligne 9 SOURCE_SEULE ; 99 CONTROLE_SEUL ; 3 APPARIE mais écart 0.0010.

<details>
<summary>Indice (après un premier essai)</summary>

Une ligne peut être appariée **et** avoir un désaccord sur la valeur.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 11-05 - Diagnostiquer les écarts]] · **Retour :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]]
