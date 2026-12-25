---
title: "Jeux CSV - Lot 16-18"
formation: SSIS
type: ressources
tags: [ssis, csv]
---

# Jeux CSV — lot 16 à 18

Tous les taux sont **fictifs** ; ne pas les analyser comme des cours de devises réels.

| Sous-dossier | Fichier | Lignes de données | Utilisation |
|---|---|---:|---|
| `Entree` | `taux_lot_A.csv` | 7 | Import CH16 et Foreach CH17–18 |
| `Entree` | `taux_lot_B.csv` | 8 | Foreach CH17–18 ; variante CH15 |
| `Entree` | `taux_lot_C.csv` | 6 | Foreach CH17–18 |
| `Tests` | `taux_test_vide.csv` | 0 | Brancher vers `JournalVide` au CH16 |
| `Tests` | `taux_test_invalide.csv` | 1 invalide (`Ligne=X`) | Branche Failure ; garder hors `Entree` |

**Total de référence Foreach :** 21 (7 + 8 + 6). Les fichiers A et B proviennent des jeux valides du lot 13–15, afin de préserver la continuité. Leur provenance distincte est conservée dans `FichierSource`.

Tous les fichiers ont un en-tête, séparateur virgule, dates `YYYY-MM-DD`, point décimal, sans guillemets nécessaires, encodage UTF-8. On recommande de définir les champs comme texte dans la source Flat File puis de les convertir explicitement dans Data Conversion.

Chemins Windows conseillés : `C:\SSIS-Lab\16-18\Entree\` et `C:\SSIS-Lab\16-18\Tests\`. Ces emplacements **ne sont pas créés automatiquement** par le ZIP ; les copier manuellement selon la machine.
