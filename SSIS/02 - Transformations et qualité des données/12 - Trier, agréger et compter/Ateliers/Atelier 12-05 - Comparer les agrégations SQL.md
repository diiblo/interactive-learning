---
title: "Atelier 12-05 - Comparer les agrégations SQL"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-12]
---

# Atelier 12-05 - Comparer les agrégations SQL

**Durée indicative :** 25 min · **Cours :** [[Chapitre 12 - Trier, agréger et compter]] · **Progression :** chapitre 12.

## Situation / objectif

Valider que la logique SSIS et la logique SQL répondent à la même question.

## Manipulations à réaliser

Exécute une requête `GROUP BY Statut` sur `TauxRapproches` et confronte chaque compteur à `SyntheseStatut`. Explique `COUNT(*)`, `COUNT(Ligne)` et `COUNT(DISTINCT Statut)` dans ce jeu.

## Preuve à déposer dans tes notes

Les 3 valeurs sont identiques dans SQL et SSIS ; total 8, statuts distincts 3.

<details>
<summary>Indice (après un premier essai)</summary>

Le champ Ligne est non NULL, donc COUNT(Ligne) compte toutes les lignes.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 12-05 - Comparer les agrégations SQL]] · **Retour :** [[Chapitre 12 - Trier, agréger et compter]]
