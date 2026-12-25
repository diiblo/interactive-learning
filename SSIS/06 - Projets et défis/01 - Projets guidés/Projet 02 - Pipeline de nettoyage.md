---
title: "Projet 02 - Pipeline de nettoyage"
formation: SSIS
suivi_parcours: ssis-v3
type: projet
tags: [ssis, projet, partie-ii]
---

# Projet 02 — Pipeline de nettoyage

## Contexte

Tu interviens dans un service financier fictif. Des taux issus de plusieurs canaux arrivent sous forme de CSV. Tu dois livrer un pipeline **traçable**, capable de nettoyer, qualifier, enrichir, rapprocher et résumer les résultats, **sans masquer les anomalies**.

Ce projet clôt la partie II. Il rassemble les étapes déjà étudiées, pas de nouvelle commande magique. Les données sont synthétiques : aucun taux fourni ne doit être considéré comme une cotation réelle.

## Entrées et règles

- **Entrée principale** : `taux_change_07_09.csv` (12 lignes, lot précédent).
- **Contrôle externe** : `controle_taux_11.csv` (7 lignes, ce lot).
- **Référentiel** : `RefDevise` avec 5 codes ; JPY volontairement absent.
- Base cible : **SSIS_Lab**, instance d'exercices. Ne modifie pas `AdventureWorksDW2025`.
- Le chemin technique conserve les lignes non convertibles, le routage métier conserve les rejets métier, le Lookup conserve les devises non référencées et le Merge Join conserve les deux côtés absents.

## Travail demandé

1. **Préparer** : rendre les scripts SQL de création idempotents, réinitialiser proprement les seules tables des packages exécutés.
2. **Qualifier** (07–09) : typer, nettoyer, calculer le motif de rejet et router les **12** lignes ; contrôler **3 WEB / 4 autres / 3 métier / 0 quarantaine / 2 techniques**.
3. **Enrichir** (10) : joindre la référence devise ; contrôler **6 avec référence / 1 sans (ligne 8, JPY)**.
4. **Rapprocher** (11) : empiler les 7 valides et comparer au contrôle CSV par FULL Join ; contrôler **6 appariées / 1 source seule (9) / 1 contrôle seul (99)**.
5. **Synthétiser** (12) : grouper par statut ; produire **3 groupes, total 8**. Vérifier les variables Row Count **8 → 3** et l'écart de taux **0.0010 en ligne 3**.
6. **Prouver** : exécuter `07 - Ressources/10-12 - Rapprochements et agrégations/SQL/04_audit_strict_10_12.sql` dans SSMS et conserver le verdict final. Tester une **seconde exécution après purge ciblée** : même résultat, aucune ligne dupliquée.

## Livrables

- Fichiers `.dtsx` de **ton projet Visual Studio**, construits localement (non inclus dans cette archive).
- Captures annotées des flux et des paramètres de Lookup, Union All, Sort, Merge Join et Aggregate.
- Un fichier de résultats SQL ou captures du contrôle : volumes, lignes 8/9/99 et ligne 3.
- Une note `Bilan Projet 02` : données d'entrée, résultat constaté, différences entre trois types de non-correspondance, limites et pistes d'amélioration.

## Grille d'évaluation

| Critère | Attendu |
|---|---|
| Conservation | aucune disparition silencieuse entre les étapes |
| Exactitude | résultats de 12, 7 et 8 lignes, selon les périmètres |
| Non-correspondances | JPY, ligne 9, ligne 99 correctement identifiées |
| Audit | script strict réussi en état de base |
| Robustesse | seconde exécution après remise à zéro **ciblée** |
| Explication | capacité à distinguer conversion, métier, référence, rapprochement, agrégation |

## Pour aller plus loin (non obligatoire)

Ajoute JPY à la référence sur une copie, compare **7 / 0** à **6 / 1**, puis restaure l’état initial. Essaie le CSV de contrôle **variante** et compare les groupes ; reviens au contrôle de base avant l'audit final.

[[Chapitre 10 - Enrichir les données avec Lookup]] · [[Chapitre 11 - Fusionner et rapprocher plusieurs sources]] · [[Chapitre 12 - Trier, agréger et compter]]
