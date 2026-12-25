---
title: "Chapitre 30 - Concevoir une solution ETL complète"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-30]
---


# Chapitre 30 — Concevoir une solution ETL complète

**Partie V — Data Warehouse et pratiques avancées** · **Durée indicative :** 4 h + 6 ateliers · **Prérequis :** chapitres 04–29, en particulier [[Chapitre 25 - Rendre les ETL fiables et relançables]], [[Chapitre 26 - Alimenter un entrepôt décisionnel]], [[Chapitre 27 - Gérer l’évolution des dimensions]], [[Chapitre 28 - Optimiser les performances SSIS]] et [[Chapitre 29 - Personnaliser et sécuriser les traitements]].

## Situation professionnelle

L'entreprise veut un chargement **quotidien, traçable et relançable** des observations de change. Le traitement doit produire un mini Data Warehouse consultable, maintenir l'historique de la dimension devise et ne pas confondre les fichiers sources avec des données métier de production.

**Livrable :** une architecture composée de packages SSIS, un contrat de données, des requêtes métier, un plan de tests et un dossier de mise en exploitation. Après ce chapitre, tu réaliseras le **[[Projet 05 - Alimentation d'un Data Warehouse]]** sans correction sous les yeux.

## 1. Rédiger le contrat et l'état cible (20 min)

Données **canoniques** : `taux_lot_A.csv` (7 lignes), `taux_lot_B.csv` (8), `taux_lot_C.csv` (6), total **21**. Les copies strictement identiques dans A et B restent deux événements distincts car le grain est `(FichierSource,Ligne)`.

| Objet | Contrat |
|---|---|
| Entrée | CSV à 6 champs, en-tête, types/culture contrôlés, noms `taux_lot_*.csv` autorisés |
| Source qualifiée | `dbo.TauxProjet03` avec `(FichierSource,Ligne)` unique |
| Dimensions | `DW26_DimDevise` = 6, `DW26_DimDate` = 8, `DW26_DimCanal` = 3 |
| Historisation | `DW27_DimDeviseHist` = 7 versions après modification pédagogique de EUR du 06/10/2026 |
| Faits | `DW27_FactTaux` = 21, exactement une version de devise par fait |
| Taux | DECIMAL ; mesure non additive, ne pas sommer des taux |
| Rejets | Conservation et diagnostic ; aucune réussite de chargement si un contrôle obligatoire échoue |

Ces valeurs sont attendues **uniquement si** les scripts du laboratoire et les entrées fournies sont appliqués à l'état de référence. Ne présente pas cette cible comme un résultat d'exécution effectué ici.

## 2. Organiser les packages et leurs dépendances (25 min)

```text
CH30_Orchestrateur.dtsx
  ├─ SQL_VerifierParametresEtSource
  ├─ PKG_CollecterQualifier.dtsx       (Projet 04, source → staging → publication)
  ├─ PKG_Dimensions.dtsx               (devise, date, canal, historisation Type 2)
  ├─ PKG_FaitsHistoriques.dtsx         (Lookup temporel et publication atomique)
  ├─ SQL_VerifierConcordance          (source/faits/dimensions)
  └─ SQL_ConsignerBilan               (seulement en cas de succès global)
```

Les **contraintes de précédence `Success`** bloquent les faits si la dimension échoue. Configure **Execute Package Task** pour les packages enfants du projet et leurs paramètres. Les composants `OnError` conservent l'information d'échec ; ils ne transforment pas une erreur en succès. Utilise **un GUID métier unique par tentative de bout en bout** et conserve séparément l'`execution_id` numérique de SSISDB, si déployé.

## 3. Traiter dimensions et faits dans le bon ordre (30 min)

1. Exécute `05_26_creer_etoile.sql` puis les chargements de dimensions du chapitre 26 si ces tables sont absentes, dans **SSIS_Lab**.
2. Charge les dimensions date/canal/devise sur `TauxProjet03`. La clé de substitution est résolue par Lookup ; un No Match est une anomalie à diagnostiquer.
3. Initialise la dimension historisée par `11_27_initialiser_dim.sql`, puis applique **une seule évolution pédagogique** de EUR avec `usp_DW27_AppliquerType2` effet le 06/10/2026. La version ancienne doit se terminer le 06/10 **exclus** ; la nouvelle commence au 06/10.
4. Résous la devise des faits **avec un intervalle temporel** (`DateTaux >= ValidFrom AND (ValidTo IS NULL OR DateTaux < ValidTo)`). Un Lookup égalité simple sur EUR est ambigu après historisation.
5. Dans une **transaction ciblée** du laboratoire, charge les 21 faits et vérifie qu'un fait n'est présent qu'une fois et qu'aucune clé n'est orpheline. Le SQL de référence du chapitre 27 fournit une stratégie ensembliste ; ton package doit la matérialiser et la contrôler.

**Cas concret :** 4 occurrences EUR antérieures au 06/10/2026 doivent référencer l'ancienne version ; les 2 occurrences du 07/10 et du 08/10 doivent référencer la nouvelle version. Les dates du scénario EUR sont **fictives** et servent uniquement à tester le Type 2.

## 4. Fournir une sortie métier et des indicateurs (20 min)

Le script `06_30_vue_analyse.sql` crée **dans SSIS_Lab seulement** `dbo.DW30_VueTauxHist`, qui associe chaque fait historisé à la date, au canal et au libellé en vigueur. Le script `07_30_analyses_lecture.sql` propose : **effectifs par canal**, **moyenne du taux par devise et canal** et **répartition des versions EUR**. Compare la moyenne à une somme de taux : la somme ne représente pas une mesure financière pertinente ici.

Si ton projet utilise une autre règle de grain, adapte explicitement les tests ; ne change pas silencieusement le grain du projet initial.

## 5. Rendre la chaîne relançable (30 min)

- Les trois fichiers originaux doivent rester intacts. L'archive se fait par **copie contrôlée**, sans écraser un fichier différent du même nom.
- Chaque tentative a un GUID ; le transit est isolé par GUID et fichier.
- La publication de la source qualifiée est transactionnelle. Pour la table de faits historisés, applique aussi une publication atomique ciblée ; ne lance pas `TRUNCATE` hors transaction avant un Data Flow fragile.
- La relance de la même entrée ne double ni les 21 faits ni la version EUR.
- Une erreur de conversion sur C, un B vide ou une archive conflictuelle doivent bloquer le chemin de succès, sans détruire la dernière photographie fiable.

**Attention :** une copie de fichier et un `COMMIT SQL` ne sont pas une seule transaction distribuée. Les cas entre ces étapes doivent être décrits dans la procédure de reprise.

## 6. Recetter, déployer, transmettre (30 min)

Avant de produire un `.ispac` dans Visual Studio/SSDT : donne un nom distinct à chaque package, valide les variables et paramètres, et utilise des connexions configurables. Après déploiement SSISDB, compare LAB/RECETTE, les droits du compte de service, et les logs **sans secrets**. La planification SQL Server Agent n'est activée que sur un environnement de test autorisé.

La feuille `07 - Ressources/28-30 - Performance et projet final/Modeles/Matrice_recette_30.md` couvre les scénarios T1–T10. `08_30_recette_lecture.sql` contrôle les invariants sans modifier les tables ; `09_30_enregistrer_recette.sql` permet d'archiver des mesures manuelles dans une table séparée mais n'est pas nécessaire au projet.

## 7. Passage du tutoriel à une solution maintenable

Sais-tu expliquer sans le corrigé : où passe chaque ligne du CSV, où sont conservées les erreurs, quelles transformations modifient les valeurs, quelles informations prouvent une réussite, quelle version de EUR correspond à chaque date, comment reprendre sans doubler et comment refuser un chemin inattendu ? Si non, corrige l'architecture avant d'ajouter des optimisations.

**Ateliers :** [[Atelier 30-01 - Rédiger le contrat du flux]] · [[Atelier 30-02 - Dessiner les packages de la solution]] · [[Atelier 30-03 - Orchestrer les dimensions et faits]] · [[Atelier 30-04 - Valider la dimension historisée]] · [[Atelier 30-05 - Prouver une reprise après incident]] · [[Atelier 30-06 - Constituer la recette finale]].

**Évaluation finale :** [[Projet 05 - Alimentation d'un Data Warehouse]] · [[Corrigé du Projet 05 - Alimentation d'un Data Warehouse]] (après tentative) · [[Tableau de bord]].
