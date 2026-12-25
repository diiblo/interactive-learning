---
title: "Atelier 12-02 - Trier sans supprimer"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-12]
---

# Atelier 12-02 - Trier sans supprimer

**Durée indicative :** 20 min · **Cours :** [[Chapitre 12 - Trier, agréger et compter]] · **Progression :** chapitre 12.

## Situation / objectif

Voir que le tri n’est pas un dédoublonnage.

## Manipulations à réaliser

Crée l’OLE DB Source CH12, place `Row Count` puis `Sort` : `Statut` croissant (1), `Ligne` croissant (2), aucun retrait des doublons. Vérifie les 8 lignes en Data Viewer.

## Preuve à déposer dans tes notes

8 lignes avant et après Sort, avec les 6 APPARIE consécutives.

<details>
<summary>Indice (après un premier essai)</summary>

L’option de suppression de doublons est distincte du tri.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 12-02 - Trier sans supprimer]] · **Retour :** [[Chapitre 12 - Trier, agréger et compter]]
