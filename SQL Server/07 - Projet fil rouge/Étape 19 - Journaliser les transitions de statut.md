---
title: "Étape 19 — Journaliser les transitions de statut"
type: jalon
parcours: sql-server-lbd
partie: 4
ordre: 19
prerequis: 27
obligatoire: true
tags: [sql-server, fil-rouge, t-sql]
---

# Étape 19 — Journaliser les transitions de statut

> [!info] Fil rouge, obligatoire
> [[Chapitre 27 - Comprendre et tester les triggers DML|Chapitre 27]] · [[00 - Sommaire de la programmation T-SQL|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Mission :** la direction veut un historique des changements de statut de deux commandes fictives ; l’atelier doit prouver que l’audit suit aussi les changements annulés.

**Environnement :** `LBD_GestionCommerciale`, préparé par les scripts `31` à `33`. `AdventureWorks2025` reste une base de consultation **en lecture seule**. Ce jalon utilise uniquement les notions déjà introduites jusqu'au chapitre 27.

## Contrat à respecter

1. Créer `Ex27_CommandeStatut` et `Ex27_StatutJournal` dans le laboratoire.
2. Installer un trigger `AFTER UPDATE` limité à `Ex27_CommandeStatut`.
3. Comparer `inserted` et `deleted` et ignorer les réassignations du même statut.
4. Tester **deux commandes en un seul UPDATE**, puis annuler toute la transaction.
5. Ne pas installer de trigger sur `dbo.Commande` : les vrais jalons historiques ne doivent pas changer de comportement en cachette.

## Vérifications obligatoires

| Test | Vérification |
|---|---|
| Une commande | Une ligne d’audit pendant la transaction |
| Deux commandes | Deux nouvelles lignes pour un seul UPDATE |
| Même statut | Aucune nouvelle ligne due à ce non-changement |
| ROLLBACK | Données et journal revenus à l’état initial |
| Tables historiques | Aucun trigger de ce jalon sur `dbo.Commande` |

> [!question]- Travail autonome — Jalon 19
> Écris la solution dans un fichier `Jalon19.sql`. Exécute chaque test, conserve les résultats et justifie les cas limites. Ne lis le corrigé qu'après avoir essayé.

> [!tip]- Indice
> Relis la section centrale du chapitre 27, puis vérifie d'abord le contrat des paramètres et les effets sur les données avant de programmer.

> [!success]- Corrigé expliqué — Jalon 19
> ```sql
> CREATE OR ALTER TRIGGER dbo.trg_LBD_Ex27_Statut_Audit
> ON dbo.Ex27_CommandeStatut
> AFTER UPDATE
> AS
> BEGIN
>     SET NOCOUNT ON;
>     INSERT INTO dbo.Ex27_StatutJournal (Numero, AncienStatut, NouveauStatut)
>     SELECT i.Numero, d.Statut, i.Statut
>     FROM inserted AS i JOIN deleted AS d ON d.Numero=i.Numero
>     WHERE i.Statut <> d.Statut;
> END;
> ```
>
> **Explication :** Le trigger travaille **par ensembles**, pas ligne par ligne. Tous les événements appartiennent à la même transaction que l’opération initiale, donc ils s’annulent eux aussi. Le script 63 fournit la création des tables, les données et les essais complets.
>
> **Fichier exécutable :** `63 - Fil rouge audit transitions de statut.sql` contient la solution complète, les délimitations `GO` nécessaires et les tests. La démonstration a été conçue pour la base de laboratoire, mais n'a pas été exécutée ici sur SQL Server 2025.

**Livrables :** script SQL, captures ou relevés de résultats des tests et une courte note expliquant ce qui échouerait si le traitement était mal paramétré.

- [ ] **Jalon 19 validé** : contrat, cas limites, tests et absence d'effet non souhaité vérifiés. #suivi-sql-server-lbd

[[00 - Sommaire de la programmation T-SQL|Sommaire]] · [[01 - Tableau de bord|Progression]]
