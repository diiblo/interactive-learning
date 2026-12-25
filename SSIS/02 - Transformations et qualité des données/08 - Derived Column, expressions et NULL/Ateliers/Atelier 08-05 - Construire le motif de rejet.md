---
title: "Atelier 08-05 - Construire le motif de rejet"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-08]
---

# Atelier 08-05 - Construire le motif de rejet

**Durée indicative :** 25 min · **Chapitre :** [[Chapitre 08 - Derived Column, expressions et NULL]].

## Mission

Calculer un motif unique et explicable pour chaque enregistrement.

## Travail demandé

Dans `DRV_CalculerQualite`, ajoute `MotifRejet` avec trois tests ordonnés : devise de longueur différente de 3, taux non positif, canal hors WEB/API/PARTNER, sinon OK.

## Livrable / preuve

L’expression complète et un extrait SQL des lignes 1, 6, 7 et 12.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

Calcule les colonnes nettoyées dans Derived 1 **avant** de les référencer dans Derived 2.

</details>

## Critères d'acceptation

- [ ] Motifs attendus : 1→OK ; 6→CODE_INVALIDE ; 7→TAUX_NON_POSITIF ; 12→CANAL_INCONNU.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 08-05 - Construire le motif de rejet]] · [[Chapitre 08 - Derived Column, expressions et NULL|Retour au cours]]
