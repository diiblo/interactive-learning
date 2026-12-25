---
title: "Corrigé du Projet 04 - ETL industrialisé"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-25]
---

# Corrigé du Projet 04 — ETL industrialisé

**À lire après :** [[Projet 04 - ETL industrialisé]]. Cette correction est un **guide de vérification**, pas la preuve que l'exécution a eu lieu sur ton ordinateur.

## 1. Configuration

Le package clone le Projet 03 en conservant **un unique** `ExecutionId` hors boucle, `FichierCourant` dans le Foreach et `NbChargees` remis à zéro par fichier. Les connexions utilisent les dossiers du chapitre 22 via des paramètres ; les fichiers de test négatif sont physiquement séparés du répertoire canonique.

## 2. Publication fiable

Le traitement nominal est : valider fichier → préparer staging `(RunId,FichierSource)` → charger staging → comparer compteur → vérifier archive/copie → appeler `dbo.usp_PublierFichier25` → contrôler cible et journal. La procédure `03_25_procedure_publication.sql` effectue `DELETE` ciblé, `INSERT` et journal `SUCCES` dans **une transaction**, avec rollback en cas d'erreur.

Si l'archive échoue, **aucune publication ne doit être démarrée**. Si la publication SQL échoue, la cible doit revenir à son état SQL avant la tentative ; l'archive déjà créée peut néanmoins rester présente. **Aucun `SUCCES` ne doit être inscrit indépendamment** dans une tâche qui contourne la procédure.

## 3. Évaluation des tests

| Test | Résultat correct et explication |
|---|---|
| T1 | 21 faits dans la cible, archives A/B/C et 3 `SUCCES` regroupés sous 1 GUID si le package tourne réellement |
| T2 | nouvelle tentative GUID ; les anciennes lignes du même fichier sont remplacées : cible reste 21 ; le journal des tentatives s'enrichit |
| T3 | staging à zéro ligne ; contrôle `>0` échoue ; pas de publication ni `SUCCES` |
| T4 | conversion invalide ; blocage du chemin nominal, sortie d'erreur conservée |
| T5 | Script Task d'archivage refuse un fichier différent de même nom, ne détruit pas l'archive |
| T6 | la procédure lève **52511** sur compteur inexact ; elle n'effectue pas le DELETE/INSERT du fichier |
| T7 | changer l'environnement sélectionné modifie les chemins *si et seulement si* la liaison au paramètre est effective |

## 4. Requêtes de contrôle

```sql
-- Dans SSIS_Lab, après un lancement réel
SELECT FichierSource,COUNT(*) Nb FROM dbo.TauxProjet03 GROUP BY FichierSource;
SELECT ExecutionId,COUNT(*) NbFichiers,SUM(NbLignes) Nb
FROM dbo.JournalProjet03 WHERE Etat=N'SUCCES'
GROUP BY ExecutionId;
```

**Ne déduis pas l'identité du dernier lancement** du fait que 21 lignes sont en base : vérifie dates, GUID, fichiers, archive et statut de l'exécution. `JournalProjet03.ExecutionId` est un GUID métier texte, **différent** de `SSISDB.catalog.executions.execution_id`.

## 5. Limites assumées et améliorations possibles

Une copie et un `COMMIT SQL` ne constituent pas une transaction distribuée. Une tolérance complète aux doublons, des retries automatiques, des snapshots immuables, une concurrence entre exécutions ou une quarantaine des fichiers demandent des politiques supplémentaires et des tests dédiés.

**Réussite attendue :** 7 tests décrits, au moins T1–T6 réellement essayés si SSIS est installé, et une documentation d'incident exploitable.

[[Projet 04 - ETL industrialisé|Retour au projet]] · [[Chapitre 26 - Alimenter un entrepôt décisionnel|Suite]]
