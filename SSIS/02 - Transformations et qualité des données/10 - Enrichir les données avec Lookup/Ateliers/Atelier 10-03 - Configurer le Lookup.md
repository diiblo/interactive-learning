---
title: "Atelier 10-03 - Configurer le Lookup"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-10]
---

# Atelier 10-03 - Configurer le Lookup

**Durée indicative :** 30 min · **Cours :** [[Chapitre 10 - Enrichir les données avec Lookup]] · **Progression :** chapitre 10.

## Situation / objectif

Enrichir les devises connues et contrôler leurs colonnes de référence.

## Manipulations à réaliser

Dans `CH10_LookupDevises.dtsx`, ajoute Lookup après l’OLE DB Source. Choisis `Full cache`, `RefDevise`, la liaison `CodeDeviseNet=CodeDevise`, et récupère `FamilleDevise`/`LibelleDevise`. Branche le chemin trouvé.

## Preuve à déposer dans tes notes

6 lignes dans `dbo.TauxAvecReference`, sans doublon ; libellé de la ligne 1 = Euro.

<details>
<summary>Indice (après un premier essai)</summary>

Dans `General`, traite explicitement les non-correspondances avant de lancer.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 10-03 - Configurer le Lookup]] · **Retour :** [[Chapitre 10 - Enrichir les données avec Lookup]]
