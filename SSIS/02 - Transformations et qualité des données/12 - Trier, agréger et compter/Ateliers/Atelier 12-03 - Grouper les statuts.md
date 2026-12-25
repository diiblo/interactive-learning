---
title: "Atelier 12-03 - Grouper les statuts"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-12]
---

# Atelier 12-03 - Grouper les statuts

**Durée indicative :** 30 min · **Cours :** [[Chapitre 12 - Trier, agréger et compter]] · **Progression :** chapitre 12.

## Situation / objectif

Passer de 8 lignes détaillées à 3 lignes de synthèse.

## Manipulations à réaliser

Ajoute Aggregate : `Statut -> Group by`, `Ligne -> Count` alias `NbLignes`. Puis Row Count 2 et OLE DB Destination `SyntheseStatut`. Compare les groupes en SQL.

## Preuve à déposer dans tes notes

APPARIE=6, SOURCE_SEULE=1, CONTROLE_SEUL=1, exactement trois lignes.

<details>
<summary>Indice (après un premier essai)</summary>

En sortie Aggregate, les colonnes non groupées et non agrégées disparaissent.

</details>

## Critères d'acceptation

- [ ] Le package ou la requête attendu a été configuré par moi et exécuté sur mon environnement de formation.
- [ ] Le résultat de la mission est contrôlé par une preuve vérifiable, pas seulement par un composant vert.
- [ ] Je peux expliquer un échec ou une relance à partir des données de ce lot.

**Corrigé :** [[Corrigé 12-03 - Grouper les statuts]] · **Retour :** [[Chapitre 12 - Trier, agréger et compter]]
