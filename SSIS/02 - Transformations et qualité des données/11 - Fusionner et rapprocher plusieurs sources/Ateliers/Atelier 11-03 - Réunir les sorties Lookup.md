---
title: "Atelier 11-03 - Réunir les sorties Lookup"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-11]
---

# Atelier 11-03 - Réunir les sorties Lookup

**Durée indicative :** 25 min · **Cours :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]] · **Progression :** chapitre 11.

## Situation / objectif

Reformer les 7 lignes métier à partir des deux destinations du CH10.

## Manipulations à réaliser

Crée deux OLE DB Sources `SELECT Ligne AS LigneSource,TauxMoyen AS TauxSource` depuis `TauxAvecReference` et `TauxSansReference` ; branche un `Union All`, puis vérifie le nombre de lignes en Data Viewer.

## Preuve à déposer dans tes notes

7 lignes métier distinctes, ligne 8 incluse même si Lookup était sans correspondance.

<details>
<summary>Indice (après un premier essai)</summary>

Les alias **et les métadonnées** des colonnes doivent correspondre dans Union All.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 11-03 - Réunir les sorties Lookup]] · **Retour :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]]
