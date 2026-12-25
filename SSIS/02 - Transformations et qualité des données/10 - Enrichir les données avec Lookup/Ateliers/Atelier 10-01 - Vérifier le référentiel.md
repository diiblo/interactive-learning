---
title: "Atelier 10-01 - Vérifier le référentiel"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-10]
---

# Atelier 10-01 - Vérifier le référentiel

**Durée indicative :** 20 min · **Cours :** [[Chapitre 10 - Enrichir les données avec Lookup]] · **Progression :** chapitre 10.

## Situation / objectif

Préparer la petite dimension de devises sans modifier les tables du chapitre 09.

## Manipulations à réaliser

Dans SSMS, exécute `00_tables_10_12.sql` puis `01_reference_devises.sql`. Affiche le contenu de `RefDevise` et cherche JPY. Explique l’intérêt d’une clé primaire.

## Preuve à déposer dans tes notes

Capture de 5 lignes distinctes et absence de JPY, plus une phrase sur l’unicité.

<details>
<summary>Indice (après un premier essai)</summary>

Recherche le `PRIMARY KEY` dans le script de création.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 10-01 - Vérifier le référentiel]] · **Retour :** [[Chapitre 10 - Enrichir les données avec Lookup]]
