---
title: "Corrigé 07-04 - Convertir les quatre champs"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-07]
---

# Corrigé 07-04 - Convertir les quatre champs

**Énoncé :** [[Atelier 07-04 - Convertir les quatre champs]].

## Démarche corrigée

Sélectionner quatre entrées : `Ligne`→`DT_I4`, `DateTaux`→`DT_DBDATE`, `TauxMoyen` et `TauxCloture`→`DT_NUMERIC(12,4)` ; mettre les alias convenus. Relier la sortie bleue à OLE DB sur `dbo.TauxConvertis`. Les mauvaises lignes 10 et 11 doivent aller sur la **sortie d’erreur** et non bloquer tout le Data Flow.

## Vérification et piège

Si la transformation échoue à la première erreur, ouvrir Configure Error Output et régler Error ainsi que Truncation sur Redirect row.

**Important :** les nombres attendus concernent le **CSV de base** (12 données) ; les tables de ce package doivent avoir été vidées au début de l'exécution. Aucune exécution SSIS réelle n'a été réalisée ici : confronte ces résultats aux tiens.

[[Atelier 07-04 - Convertir les quatre champs|Revoir l'atelier]] · [[Chapitre 07 - Comprendre les types de données SSIS|Retour au cours]]
