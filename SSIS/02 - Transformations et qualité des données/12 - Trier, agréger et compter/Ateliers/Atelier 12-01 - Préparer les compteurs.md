---
title: "Atelier 12-01 - Préparer les compteurs"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-12]
---

# Atelier 12-01 - Préparer les compteurs

**Durée indicative :** 20 min · **Cours :** [[Chapitre 12 - Trier, agréger et compter]] · **Progression :** chapitre 12.

## Situation / objectif

Créer les variables d’exécution nécessaires au composant Row Count.

## Manipulations à réaliser

Dans `CH12_SyntheseQualite.dtsx`, crée `User::NbLignesAvant` et `User::NbGroupesApres` à portée Package (Int64, valeur initiale 0) ; dessine le Control Flow avec purge de SyntheseStatut.

## Preuve à déposer dans tes notes

Capture de la portée et du type des deux variables.

<details>
<summary>Indice (après un premier essai)</summary>

Row Count ne crée **pas** automatiquement sa variable.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 12-01 - Préparer les compteurs]] · **Retour :** [[Chapitre 12 - Trier, agréger et compter]]
