---
title: "Atelier 11-02 - Charger le contrôle CSV"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-11]
---

# Atelier 11-02 - Charger le contrôle CSV

**Durée indicative :** 30 min · **Cours :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]] · **Progression :** chapitre 11.

## Situation / objectif

Importer une seconde source externe dans une table dédiée du labo.

## Manipulations à réaliser

Copie `controle_taux_11.csv` dans le dossier de travail. Vide `dbo.ControleTauxExterne`. Crée un flux CSV → Data Conversion → OLE DB Destination. Assure `Ligne DT_I4`, `TauxControle DT_NUMERIC(12,4)`.

## Preuve à déposer dans tes notes

7 lignes : 1,2,3,4,5,8,99 ; la valeur ligne 3 = 1.1190.

<details>
<summary>Indice (après un premier essai)</summary>

Ne te fie pas au type String choisi automatiquement par le Flat File Connection Manager.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 11-02 - Charger le contrôle CSV]] · **Retour :** [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]]
