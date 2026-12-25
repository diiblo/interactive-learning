---
title: "Atelier 17-01 - Préparer le dossier Foreach"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-17]
---

# Atelier 17-01 - Préparer le dossier Foreach

**Durée estimée :** 20 min · **Cours :** [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]

## Situation et objectif

Isoler les bons fichiers dans un répertoire correspondant au motif voulu.

## Travail à faire

1. Copie seulement `07 - Ressources/16-18 - Orchestration et conteneurs/CSV/Entree/taux_lot_A.csv`, `taux_lot_B.csv`, `taux_lot_C.csv` dans `C:\SSIS-Lab\16-18\Entree`.
2. Place les tests vide/invalide dans `C:\SSIS-Lab\16-18\Tests`.
3. Vérifie le nombre de lignes de données de chaque CSV (exclure l'en-tête).
4. Écris le filtre `taux_lot_*.csv` et explique pourquoi `*.csv` serait trop large.

## Ce que tu dois prouver

| A | B | C | Total |
|---:|---:|---:|---:|
| 7 | 8 | 6 | 21 |

## Critères de réussite

- [ ] J'ai effectué personnellement la manipulation dans Visual Studio/SSDT ou SSMS.
- [ ] J'ai conservé une preuve observable (capture, résultat SQL, log SSIS).
- [ ] Je sais expliquer ce qui se passerait en cas d'erreur et ne confonds pas simulation et exécution.

**Après tentative :** [[Corrigé 17-01 - Préparer le dossier Foreach]] · [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]]
