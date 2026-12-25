---
title: "Jeux CSV 19-21"
formation: SSIS
suivi_parcours: ssis-v3
type: ressource
tags: [ssis, ressource]
---

# Jeux CSV — chapitres 19–21

Les CSV sont **reproduits sans modification** depuis le lot 16–18. Les taux sont fictifs. Les sources `Entree` sont **canoniques** et ne contiennent pas de rejets :

| Fichier | Lignes de données | Résultat attendu |
|---|---:|---|
| `taux_lot_A.csv` | 7 | 7 en cible |
| `taux_lot_B.csv` | 8 | 8 en cible |
| `taux_lot_C.csv` | 6 | 6 en cible |
| **Total** | **21** | **21** en cible |

`Tests/taux_test_invalide.csv` contient une valeur `X` non convertible pour `Ligne` : sert à l'échec technique du chapitre 20. `Tests/taux_test_vide.csv` contient uniquement l'entête : zéro **ligne métier** mais non zéro octet.

**Placement proposé :** `C:\SSIS-Lab\19-21\Entree` et `C:\SSIS-Lab\19-21\Tests`. Crée aussi `C:\SSIS-Lab\19-21\Archive` (vide). Le filtre du Foreach pour les cas canoniques est `taux_lot_*.csv` (fichiers seulement, non récursif). L'archive est **séparée** du dossier surveillé pour éviter de retraiter les copies.

Les chemins stockés dans `dbo.TauxProjet03.FichierSource` correspondent aux chemins réellement évalués par SSIS ; des chemins différents pour un même nom peuvent créer des clés distinctes. Sur le même laboratoire, conserver des chemins stables.

**Contrôle statique des données** ≠ exécution du package. Le script `02_controles_projet03.sql` ne remplit pas la table.
