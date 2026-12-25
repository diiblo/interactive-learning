---
title: "Projet 04 - ETL industrialisé"
formation: SSIS
suivi_parcours: ssis-v3
type: projet
tags: [ssis, projet, chapitre-25]
---

# Projet 04 — ETL industrialisé

**Position :** après [[Chapitre 25 - Rendre les ETL fiables et relançables]], avant [[Chapitre 26 - Alimenter un entrepôt décisionnel]]. **Durée indicative :** 4 à 6 heures. Il termine la partie IV. Il reprend le Projet 03 et les acquis des chapitres 20 à 25.

## Besoin professionnel

Une équipe data charge chaque jour des fichiers de taux de change. Les volumes sont modestes, mais l'exploitation exige de **redémarrer proprement après incident**, d'éviter un succès non prouvé et de changer d'environnement sans modifier le code.

Tu dois fournir **ton propre package SSIS** `Projet04_ETL_Industrialise.dtsx`. **Aucun package .dtsx prêt à exécuter n'est livré** : sa construction constitue le projet.

## Données d'entrée et périmètre

- Trois CSV fournis dans `07 - Ressources/25-27 - Fiabilité et Data Warehouse/CSV/Entree` : A (**7**), B (**8**), C (**6**) soit **21 lignes**.
- Base de labo `SSIS_Lab` ; tables `TauxProjet03`, `JournalProjet03`, `StageTaux25`.
- Dossiers `C:\SSIS-Lab\25-27\Entree`, `Archive`, `Tests` **sur la machine d'exécution**.
- Deux environnements facultatifs mais recommandés, inspirés du chapitre 22 : **LAB** et **RECETTE** ; compte de service avec droits limités ; **aucune production**.
- Scripts SQL `02_25_creer_stage.sql`, `03_25_procedure_publication.sql` et `04_25_controles_lecture.sql`.

## Cahier des charges obligatoire

1. Accepter seulement `taux_lot_*.csv` dans le dossier paramétré ; refuser un chemin hors dépôt.
2. Créer **un seul GUID métier** par lancement et un journal distinct par fichier.
3. Réinitialiser `NbChargees` pour chaque fichier ; typer toutes les colonnes et envoyer les rejets techniques en diagnostic, sans faux `SUCCES`.
4. Charger d'abord dans `StageTaux25`, **isolée par GUID et fichier**.
5. Contrôler un transit **non vide** et exactement égal au compteur du Data Flow.
6. Archiver en copie **sans supprimer l'original et sans écrasement de contenu divergent**.
7. Publier dans `TauxProjet03` via une **transaction SQL atomique par fichier** : remplacement ciblé + journal `SUCCES` ; aucune ligne publiée sur erreur transactionnelle.
8. Garantir **une relance du lot** avec un nouveau GUID qui aboutit au même état métier sans doublons.
9. Conserver, après exécution, l'ID et les preuves techniques (SSISDB si disponible, historique Agent si disponible) et les preuves métier (SQL + archives).
10. Fournir une **fiche d'exploitation** : cause, impact, décision de reprise, responsable, preuve de clôture.

## Architecture cible

```text
Projet04_ETL_Industrialise.dtsx
  ├─ Initialiser ExecutionId (une fois par lancement)
  └─ Foreach File Enumerator (A/B/C)
       ├─ Contrôler fichier
       ├─ Préparer / nettoyer staging pour (ID + fichier)
       ├─ Data Flow CSV → conversion → compteur → staging
       ├─ Vérifier staging (volume positif et égal au compteur)
       ├─ Copier l'archive de façon non destructive
       ├─ Publier par transaction SQL
       └─ Vérifier cible + journal SUCCES
```

Tous les liens du **chemin nominal** sont des contraintes `Success`. Le gestionnaire `OnError` doit conserver une information exploitable mais ne doit **pas** conduire au succès forcé. Un journal `ECHEC` facultatif doit être indépendant et ne pas masquer la cause initiale.

## Tests d'acceptation

| Test | Manipulation | Résultat attendu |
|---|---|---|
| T1 | Lancement avec A/B/C canoniques | 21 lignes cibles, 3 archives, 3 journaux SUCCES, 1 GUID partagé |
| T2 | Relance identique | toujours 21 lignes en cible ; nouveau GUID et nouveaux journaux |
| T3 | Copier `Tests/taux_lot_B_entete_seul.csv` dans **un dépôt de test isolé** | contrôle de volume échoue, pas de SUCCES pour ce fichier |
| T4 | Copier `Tests/taux_lot_C_conversion_invalide.csv` dans dépôt isolé | erreur de conversion, pas de SUCCES |
| T5 | Créer un conflit d'archive avec `Tests/taux_lot_A_edition_differente.csv` renommé A **uniquement en labo isolé** | archive non écrasée et pas de SUCCES |
| T6 | Provoquer un écart `@NbAttendu`/staging **dans une tentative de test** | exception 52511, cible et journal de la tentative inchangés |
| T7 | Comparer LAB/RECETTE si SSISDB disponible | paramètres effectifs connus, chemins distincts, aucun redéploiement nécessaire |

Les tests d'erreur doivent utiliser des **clones et des dossiers isolés** ; **ne modifie ni la base de production ni les archives de référence**.

## Preuves à rendre

- Package `.dtsx` et captures Control Flow / Data Flow / mapping de la procédure (construits par toi dans SSDT).
- Comptage SQL avant et après deux lancements (`04_25_controles_lecture.sql`) ; copie non éditée des logs.
- Capture de 3 fichiers archivés et preuve d'absence de suppression source.
- Un tableau T1–T7 indiquant **observé / attendu / écart** ; ne coche que les cas réellement exécutés.
- Une fiche de reprise basée sur `07 - Ressources/25-27 - Fiabilité et Data Warehouse/Modeles/Fiche_exploitation_projet04.md`.

## Barème (20 points)

| Critère | Points |
|---|---:|
| Orchestration et paramètres reproductibles | 4 |
| Transit typé et contrôles de quantité | 4 |
| Publication atomique, sans doublons ni faux succès | 5 |
| Archive sûre et tests de reprise | 4 |
| Observabilité et dossier de preuve | 3 |

**Après réalisation :** [[Corrigé du Projet 04 - ETL industrialisé]].
