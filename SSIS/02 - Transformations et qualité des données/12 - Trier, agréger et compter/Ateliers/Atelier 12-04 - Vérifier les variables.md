---
title: "Atelier 12-04 - Vérifier les variables"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-12]
---

# Atelier 12-04 - Vérifier les variables

**Durée indicative :** 20 min · **Cours :** [[Chapitre 12 - Trier, agréger et compter]] · **Progression :** chapitre 12.

## Situation / objectif

Lire Row Count au bon moment et comparer au nombre de groupes.

## Manipulations à réaliser

Exécute CH12. Après la fin du Data Flow, inspecte les variables dans le débogueur et compare leurs valeurs à celles de la table `SyntheseStatut`.

## Preuve à déposer dans tes notes

`NbLignesAvant=8` et `NbGroupesApres=3` pour le CSV de base.

<details>
<summary>Indice (après un premier essai)</summary>

Row Count met sa variable à jour après le passage de la dernière ligne.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 12-04 - Vérifier les variables]] · **Retour :** [[Chapitre 12 - Trier, agréger et compter]]
