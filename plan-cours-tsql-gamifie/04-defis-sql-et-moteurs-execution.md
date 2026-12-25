# 04 — Défis SQL interactifs et moteurs d'exécution

> **Livrable M2 (F6 / AC3, AC4) — Contrat d'interface `M2 → M3` (Écran 3)**  
> **Cours pilote :** `/run/media/alone/Data/projects/e-learning/formation-ms-sql-server-tsql` (`70` exercices `1.1`–`8.8`, base `Boutique` + `WideWorldImporters`)  
> **Dépendances contractuelles :** `01-analyse-pedagogique-et-compatibilite.md` (`M1 → M2`), `02-plan-architecture-react-tailwind.md` (`ExecutionProvider` `sql-tsql` & Design System), `03-parcours-gamification-xp-badges-quiz.md` (XP, rangs, badges)  
> **Contrainte stricte :** Document de conception et d'architecture exclusivement (aucun code applicatif ReactJS / TailwindCSS généré sur disque).

---

## Table des matières

- [Synthèse exécutive & Prise de position architecturale](#synthèse-exécutive--prise-de-position-architecturale)
- [1. Socle de données (`Boutique` & `WideWorldImporters`) et taxonomie des 70 défis](#1-socle-de-données-boutique--wideworldimporters-et-taxonomie-des-70-défis)
  - [1.1 Modélisation opérationnelle de la base `Boutique` (6 tables · 73 lignes)](#11-modélisation-opérationnelle-de-la-base-boutique-6-tables--73-lignes)
  - [1.2 Hiérarchie réflexive `Employes.ManagerID` et cas limites des données d'amorçage](#12-hiérarchie-réflexive-employesmanagerid-et-cas-limites-des-données-damorçage)
  - [1.3 Bascule `WideWorldImporters` et 4 fixtures dédiées de Classe D](#13-bascule-wideworldimporters-et-4-fixtures-dédiées-de-classe-d)
  - [1.4 Classification exhaustive des 70 exercices et modes d'interaction par classe](#14-classification-exhaustive-des-70-exercices-et-modes-dinteraction-par-classe)
- [2. Pipeline d'évaluation et boucle de feedback immédiat en 5 étapes](#2-pipeline-dévaluation-et-boucle-de-feedback-immédiat-en-5-étapes)
  - [2.1 Étape 1 — Lint statique et analyse AST T-SQL côté client (`< 5 ms`)](#21-étape-1--lint-statique-et-analyse-ast-t-sql-côté-client--5-ms)
  - [2.2 Étape 2 — Exécution isolée et réinitialisation déterministe](#22-étape-2--exécution-isolée-et-réinitialisation-déterministe)
  - [2.3 Étape 3 — Comparateur multi-oracles (ensembliste, ordonné, DDL/DML, programmabilité & plans)](#23-étape-3--comparateur-multi-oracles-ensembliste-ordonné-ddldml-programmabilité--plans)
  - [2.4 Étape 4 — Échelle d'indices progressifs `💡 Indice` à 3 niveaux (comblement des 67 exercices)](#24-étape-4--échelle-dindices-progressifs--indice-à-3-niveaux-comblement-des-67-exercices)
  - [2.5 Étape 5 — Feedback immédiat `🧠 Explication`, renvois `§x.y.z`, XP et badges](#25-étape-5--feedback-immédiat--explication-renvois-xyz-xp-et-badges)
- [3. Comparaison argumentée : Moteur SQL réel vs moteur simulé (`C4.3`)](#3-comparaison-argumentée--moteur-sql-réel-vs-moteur-simulé-c43)
  - [3.1 Option A — Moteur simulé côté navigateur (`sql.js` / SQLite WASM, `PGlite`, `AlaSQL`)](#31-option-a--moteur-simulé-côté-navigateur-sqljs--sqlite-wasm-pglite-alasql)
  - [3.2 Option B — Moteur SQL Server 2022 réel conteneurisé (`mcr.microsoft.com/mssql/server:2022-latest`)](#32-option-b--moteur-sql-server-2022-réel-conteneurisé-mcrmicrosoftcommssqlserver2022-latest)
  - [3.3 Matrice comparative multi-critères](#33-matrice-comparative-multi-critères)
- [4. Recommandation tranchée et feuille de route : Option C — Architecture Hybride à 4 niveaux (`C4.4`)](#4-recommandation-tranchée-et-feuille-de-route--option-c--architecture-hybride-à-4-niveaux-c44)
  - [4.1 Justification pédagogique, technique et opérationnelle du choix hybride](#41-justification-pédagogique-technique-et-opérationnelle-du-choix-hybride)
  - [4.2 Architecture détaillée des 4 niveaux et routage des défis](#42-architecture-détaillée-des-4-niveaux-et-routage-des-défis)
  - [4.3 Spécification du fournisseur `ExecutionProvider` `sql-tsql` (alignée avec `02-*`)](#43-spécification-du-fournisseur-executionprovider-sql-tsql-alignée-avec-02-)
  - [4.4 Feuille de route de déploiement (Phase 1 → Phase 2) et extension multi-cours](#44-feuille-de-route-de-déploiement-phase-1--phase-2-et-extension-multi-cours)
- [5. Spécification contractuelle `M2 → M3` de l'Écran 3 — Défi SQL interactif (Figcraft)](#5-spécification-contractuelle-m2--m3-de-lécran-3--défi-sql-interactif-figcraft)
  - [5.1 Structure générale et tokens visuels partagés](#51-structure-générale-et-tokens-visuels-partagés)
  - [5.2 Anatomie détaillée des 4 zones et wireframe de référence](#52-anatomie-détaillée-des-4-zones-et-wireframe-de-référence)
  - [5.3 États d'interaction et scénario concret pour Figcraft (`Défi 4.8`)](#53-états-dinteraction-et-scénario-concret-pour-figcraft-défi-48)

---

## Synthèse exécutive & Prise de position architecturale

Sur les **70 exercices** centralisés dans `09-annexes/C-exercices/01..08.md`, l'audit du corpus établit une réalité dialectale sans appel :

- **14 exercices (20,0 %)** sont purement **conceptuels (Classe A)** et n'exigent aucun SGBD ;
- **23 exercices (32,9 %)** sont des **requêtes `SELECT` (Classe B)** sur `Boutique`, mais **5 d'entre eux** échouent syntaxiquement ou produisent un résultat silencieusement erroné sous SQLite / `sql.js` brut (`3.3` et `5.3` littéraux `N'...'`, `3.6` `TOP (3)`, `4.3` et `4.4` concaténation `+` évaluée à `0`), tandis que `4.9`–`4.10` exigent SQLite `>= 3.25` et `7.3` présente une asymétrie sur `YEAR(DateCommande)` ;
- **7 exercices (10,0 %)** relèvent du **DDL/DML sur `Boutique` (Classe C)** avec `IDENTITY(1,1)`, `SYSDATETIME()`, `N'...'` et vérification stricte des clés étrangères (`2.7`) — **7 / 7 incompatibles** avec un moteur SQLite WASM brut ;
- **26 exercices (37,1 %)** mobilisent la **programmabilité T-SQL, le TCL, l'indexation avancée, `BACKUP/RESTORE`, JSON/XML, les tables temporelles ou le DCL (Classe D)** — **26 / 26 impossibles** à exécuter fidèlement dans un émulateur navigateur.

En parallèle, **seulement 3 exercices sur 70 (`1.1`, `1.6`, `2.5`)** disposent d'un bloc `💡 Indice` natif sur disque, laissant **67 exercices** sans aide intermédiaire avant l'affichage du corrigé.

> **Recommandation tranchée :** Le projet adopte **l'Option C — Architecture Hybride à 4 niveaux** via le fournisseur `ExecutionProvider` unifié `sql-tsql` (sous-stratégies `tsql-wasm-preview` et `tsql-mssql-docker`) :
> 1. **Niveau 1 (Client, `< 5 ms`)** : Analyseur statique / AST T-SQL et validateur conceptuel (Classe A) ;
> 2. **Niveau 2 (Client, `< 15 ms`)** : Moteur `sql.js` (SQLite WASM) **strictement borné par liste d'autorisation par exercice + transpileur typé T-SQL → SQLite** pour l'aperçu instantané des 23 défis Classe B, avec **badge dialectal explicite** et sans jamais masquer la syntaxe SQL Server ;
> 3. **Niveau 3 (Serveur, `80–250 ms`)** : Bac à sable conteneurisé **SQL Server 2022 officiel** (`mcr.microsoft.com/mssql/server:2022-latest`, conforme à l'Annexe A) comme **moteur autoritaire certifiant l'XP** pour la Classe B officielle, la Classe C (`7`), la Classe D (`26`), `WideWorldImporters`, `SHOWPLAN_XML` et `STATISTICS IO` ;
> 4. **Niveau 4 (Repli hors-ligne)** : Validation structurelle AST + comparaison déclarative du jeu de résultats attendu + export script prêt pour l'instance locale Annexe A lorsque l'API Docker est indisponible.

---

## 1. Socle de données (`Boutique` & `WideWorldImporters`) et taxonomie des 70 défis

### 1.1 Modélisation opérationnelle de la base `Boutique` (6 tables · 73 lignes)

Le script `09-annexes/B-base-exemple/boutique-creation.sql` (211 lignes, cible `SQL Server 2022+` / `Azure SQL`) constitue le socle transactionnel de référence des chapitres 1 à 6 (et d'une partie des chapitres 7 et 8). Il est **idempotent** depuis `master` (`ALTER DATABASE Boutique SET SINGLE_USER WITH ROLLBACK IMMEDIATE` + `DROP DATABASE` + `CREATE DATABASE`) et initialise exactement **6 tables**, **31 colonnes**, **6 `IDENTITY(1,1)`**, **24 contraintes nommées** (`6 PK`, `6 FK`, `3 UQ`, `5 CK`, `4 DF`) et **73 lignes d'amorçage** :

| # | Table | Colonnes & types T-SQL exacts | `IDENTITY` & nullabilité | Contraintes nommées exactes | Lignes seed | Rôle pédagogique principal |
|---:|---|---|---|---|---:|---|
| 1 | `Categories` | `CategorieID INT`, `NomCategorie NVARCHAR(50)` | `CategorieID IDENTITY(1,1)` NOT NULL ; `NomCategorie` NOT NULL | `PK_Categories`, `UQ_Categories_Nom` | **5** | Référentiel catalogue (`1` Informatique, `2` Papeterie, `3` Mobilier, `4` Accessoires, `5` Logiciels) |
| 2 | `Produits` | `ProduitID INT`, `NomProduit NVARCHAR(100)`, `CategorieID INT`, `PrixUnitaire DECIMAL(10,2)`, `Stock INT` | `ProduitID IDENTITY(1,1)` NOT NULL ; toutes NOT NULL | `PK_Produits`, `CK_Produits_Prix` (`PrixUnitaire > 0`), `DF_Produits_Stock` (`0`), `CK_Produits_Stock` (`Stock >= 0`), `FK_Produits_Categories` → `Categories(CategorieID)` | **15** | Cible centrale DML/SELECT/Index/Triggers (`1..15`, prix `4.90` à `899.00`, stocks `8` à `999`) |
| 3 | `Clients` | `ClientID INT`, `Nom NVARCHAR(50)`, `Prenom NVARCHAR(50)`, `Email NVARCHAR(255)`, `Ville NVARCHAR(100)`, `DateInscription DATE` | `ClientID IDENTITY(1,1)` NOT NULL ; `Ville` **NULL** ; autres NOT NULL | `PK_Clients`, `UQ_Clients_Email`, `DF_Clients_DateInsc` (`CAST(SYSDATETIME() AS DATE)`) | **10** | Filtres `IN`/`LIKE`/`DISTINCT`, `LEFT JOIN`, `EXISTS`, `ROLLBACK` (`1..10`) |
| 4 | `Employes` | `EmployeID INT`, `Nom NVARCHAR(50)`, `Prenom NVARCHAR(50)`, `Fonction NVARCHAR(60)`, `Service NVARCHAR(50)`, `ManagerID INT`, `DateEmbauche DATE`, `Salaire DECIMAL(10,2)` | `EmployeID IDENTITY(1,1)` NOT NULL ; `Fonction`, `Service`, `ManagerID`, `Salaire` **NULL** ; `Nom`, `Prenom`, `DateEmbauche` NOT NULL | `PK_Employes`, `CK_Employes_Salaire` (`Salaire > 0`), `FK_Employes_Manager` → `Employes(EmployeID)` (**auto-jointure réflexive**) | **7** | Auto-jointure (`4.4`) et CTE récursive hiérarchique (`4.8`) |
| 5 | `Commandes` | `CommandeID INT`, `ClientID INT`, `EmployeID INT`, `DateCommande DATETIME2`, `Statut NVARCHAR(20)` | `CommandeID IDENTITY(1,1)` NOT NULL ; `EmployeID` **NULL** ; autres NOT NULL | `PK_Commandes`, `DF_Commandes_Date` (`SYSDATETIME()`), `DF_Commandes_Statut` (`N'En attente'`), `CK_Commandes_Statut` (`IN (N'En attente', N'Validée', N'Expédiée', N'Livrée', N'Annulée')`), `FK_Commandes_Clients` → `Clients(ClientID)`, `FK_Commandes_Employes` → `Employes(EmployeID)` | **12** | Jointures multi-tables, SARGability sur `DateCommande` (`7.3`), intégrité FK (`2.7`) |
| 6 | `LignesCommande` | `LigneCommandeID INT`, `CommandeID INT`, `ProduitID INT`, `Quantite INT`, `PrixUnitaire DECIMAL(10,2)` | `LigneCommandeID IDENTITY(1,1)` NOT NULL ; toutes NOT NULL | `PK_LignesCommande`, `CK_Lignes_Quantite` (`Quantite > 0`), `FK_Lignes_Commandes` → `Commandes(CommandeID)`, `FK_Lignes_Produits` → `Produits(ProduitID)`, `UQ_Lignes_CommandeProduit` (`(CommandeID, ProduitID)`) | **24** | Table de jonction `N:M`, CTE CA, fenêtrage cumulatif (`4.10`), triggers (`5.9`), `Columnstore` (`8.6`) |
| **Total** | **6 tables** | **31 colonnes** | **6 `IDENTITY(1,1)`** | **24 contraintes nommées (`6 PK, 6 FK, 3 UQ, 5 CK, 4 DF`)** | **73** | **Schéma de référence pour l'explorateur Écran 3** |

#### Graphe des relations de `Boutique` (référentiel pour l'explorateur de schéma)

```text
┌──────────────────┐         1:N         ┌──────────────────────┐
│    Categories    │◄────────────────────│       Produits       │
│  PK CategorieID  │  FK_Produits_Cat... │  PK ProduitID        │
│  UQ NomCategorie │                     │  CK Prix > 0, Stock  │
└──────────────────┘                     └──────────┬───────────┘
                                                    │ 1:N
┌──────────────────┐         1:N                    ▼
│     Clients      │◄───────────┐        ┌──────────────────────┐
│  PK ClientID     │            │        │    LignesCommande    │
│  UQ Email        │     ┌──────┴───────┐│  PK LigneCommandeID  │
└──────────────────┘     │  Commandes   ││  FK CommandeID       │
                         │ PK CommandeID││  FK ProduitID        │
┌──────────────────┐ 1:N │ FK ClientID  ││  UQ (Commande,Prod.) │
│     Employes     │◄────┤ FK EmployeID │└──────────▲───────────┘
│  PK EmployeID    │     └──────┬───────┘           │ 1:N
│  FK ManagerID ───┼──┐         └───────────────────┘
└────────▲─────────┘  │
         └────────────┘ (Auto-jointure réflexive à 3 niveaux)
```

### 1.2 Hiérarchie réflexive `Employes.ManagerID` et cas limites des données d'amorçage

L'interface de défi SQL doit documenter et exploiter avec précision trois caractéristiques structurelles du jeu d'essai initial (`boutique-creation.sql:139-196`) :

1. **Hiérarchie à 3 niveaux de `Employes` (`boutique-creation.sql:151-166`) :**
   - **Niveau 1 (`ManagerID IS NULL`) :** `EmployeID = 1` — Sophie Roussel (`Directrice Générale`, `Direction`, `8500.00`).
   - **Niveau 2 (`ManagerID = 1`) :** `EmployeID = 2` — Marc Faure (`Responsable Ventes`, `Ventes`, `5200.00`) ; `EmployeID = 3` — Julie Girard (`Responsable Logistique`, `Logistique`, `5000.00`).
   - **Niveau 3 (`ManagerID = 2` ou `3`) :** `EmployeID = 4` — Lucas Lambert (`Commercial`, `Ventes`, `3200.00`, manager `2`) ; `EmployeID = 5` — Léa Mercier (`Commerciale`, `Ventes`, `3100.00`, manager `2`) ; `EmployeID = 6` — Nicolas Blanc (`Préparateur`, `Logistique`, `2600.00`, manager `3`) ; `EmployeID = 7` — Chloé Henry (`Magasinière`, `Logistique`, `2550.00`, manager `3`).
   - *Conséquence pour les défis `4.4` et `4.8` :* Le `LEFT JOIN` réflexif (`4.4`) doit conserver Sophie Roussel (`Manager = NULL`), et la CTE récursive (`4.8`) doit produire exactement **7 lignes** réparties sur les niveaux `1` (`1` ligne), `2` (`2` lignes) et `3` (`4` lignes).

2. **Client sans aucune commande (`ClientID = 10` — Camille Garcia, Nice) :**
   - Les `12` commandes de `Commandes` ne référencent que les `ClientID` `1` à `9`. `ClientID = 10` reste volontairement sans commande afin de tester la différence entre `INNER JOIN` et `LEFT JOIN` + `COUNT(cmd.CommandeID)` (défi `4.2`), où `COUNT(*)` produirait l'erreur classique `1` au lieu de `0`.

3. **Colonne nullable sans valeur `NULL` dans le seed (`Commandes.EmployeID` et `Clients.Ville`) :**
   - Bien que `Commandes.EmployeID` soit déclaré `NULL`, les `12` lignes insérées portent toutes `EmployeID = 4` ou `5`. Par conséquent, le corrigé du défi `3.4` (`SELECT CommandeID, ClientID FROM Commandes WHERE EmployeID IS NULL;`) renvoie **intentionnellement `0` ligne** sur le jeu d'amorçage (`03-select.md:68`).
   - *Implication pour l'oracle :* Un comparateur purement basé sur le jeu de résultats validerait à tort une requête fausse renvoyant 0 ligne (`WHERE 1 = 0` ou `WHERE EmployeID = NULL` en `ANSI_NULLS ON`). Le comparateur **doit** combiner la vérification du résultat (`0` ligne) **et** une assertion AST exigeant la présence explicite du nœud `IS NULL` sur `EmployeID`.
   - De même, `Clients.Ville` est `NULL` dans le schéma mais renseigné sur les `10` clients initiaux ; le test `WHERE Ville IS NOT NULL` de `3.10` et `3.11` reste donc vérifié via l'AST en plus du jeu de résultats.

### 1.3 Bascule `WideWorldImporters` et 4 fixtures dédiées de Classe D

#### Rôle de `WideWorldImporters` (`09-annexes/B-base-exemple/README.md`)
Avec `73` lignes, `Boutique` ne permet pas d'observer des plans d'exécution réalistes : sur quelques pages de données, l'optimiseur de SQL Server choisit légitimement un `Table Scan` / `Clustered Index Scan` plutôt qu'un `Index Seek`, rendant invisibles les gains de la SARGability, des index couvrants `INCLUDE`, des statistiques, du *parameter sniffing* ou de la compression `Columnstore`. Conformément à `B-base-exemple/README.md:79-111`, la plateforme provisionne en Phase 2 une base **`WideWorldImporters`** (édition **`Standard`**, restaurée depuis `WideWorldImporters-Full.bak` avec `RESTORE FILELISTONLY` / `WITH MOVE ..., RECOVERY, REPLACE` si l'édition cible ne supporte pas In-Memory OLTP) pour :
- les démonstrations et défis de performance du **Module 7** (`7.1`–`7.8` : Seek vs Scan, `STATISTICS IO`, Query Store, SARGability) ;
- les ateliers avancés du **Module 8** : **§ 8.1** (XML), **§ 8.2** (JSON), **§ 8.3** (Tables temporelles *system-versioned* nativement présentes dans WWI), et **§ 8.7** (Index `Columnstore` sur tables volumineuses).

#### Les 4 fixtures complémentaires obligatoires pour les défis Classe D sur `Boutique`
L'audit des corrigés de `06-transactions.md`, `07-performance.md` et `08-sujets-complementaires.md` révèle **4 défis Classe D** qui supposent un état préalable absent de `boutique-creation.sql` brut. Le bac à sable SQL Server 2022 applique automatiquement une **fixture dédiée par défi** avant l'exécution de l'apprenant :

| Exercice(s) | Problème constaté sur `boutique-creation.sql` brut | Fixture automatique injectée avant exécution |
|---|---|---|
| **`6.2`** (`ROLLBACK`) | Le corrigé exécute `DELETE FROM Clients;` dans une transaction, mais la FK `FK_Commandes_Clients` bloque l'instruction dès qu'un client possède une commande (`06-transactions.md:31, 37`). | Provisionnement d'une table miroir sans dépendance `ClientsArchive` **ou** pré-injection du scénario guidé ciblant `WHERE ClientID = 10` (0 commande), tout en acceptant `DELETE FROM ClientsArchive` et en expliquant le blocage FK si l'apprenant teste `DELETE FROM Clients` sans filtre. |
| **`7.7` – `7.8`** (`BACKUP` / `RESTORE`) | Les corrigés utilisent des chemins Windows (`C:\Backups\Boutique_FULL.bak`, `C:\Backups\Boutique_LOG.trn`) alors que le conteneur SQL Server 2022 officiel tourne sous Linux (`/var/opt/mssql/backup/`). | Montage d'un volume éphémère `/var/opt/mssql/backup/` par session + table de correspondance documentée dans l'énoncé du bac à sable (acceptation des deux syntaxes dans la validation sémantique, et exécution réelle sur `/var/opt/mssql/backup/Boutique_<session>.bak` sur une base clône dédiée). |
| **`8.5`** (`FOR SYSTEM_TIME AS OF`) | La table `Produits` de `Boutique` n'est pas *system-versioned* par défaut (`SYSTEM_VERSIONING = OFF`), ce qui lèverait une erreur SQL `13544` lors d'un `FOR SYSTEM_TIME AS OF`. | Fixture `Produits` temporelle activée dans la base de défi `8.5` (`ALTER TABLE Produits ADD ValidFrom DATETIME2 GENERATED ALWAYS AS ROW START ..., PERIOD FOR SYSTEM_TIME (ValidFrom, ValidTo)` + `SYSTEM_VERSIONING = ON (HISTORY_TABLE = dbo.ProduitsHistorique)` + injection d'un enregistrement historique antérieur à `2025-01-01T00:00:00`), **ou** bascule directe sur une table temporelle `WideWorldImporters`. |
| **`8.7` – `8.8`** (`GRANT`/`DENY`/`REVOKE` & `CREATE ROLE`) | Le principal de base de données `analyste` (`WITHOUT LOGIN`) n'existe pas dans `boutique-creation.sql`. | Exécution préalable dans la session isolée de `IF DATABASE_PRINCIPAL_ID('analyste') IS NULL CREATE USER analyste WITHOUT LOGIN;` afin que `GRANT SELECT ON Produits TO analyste` et `ALTER ROLE lecteurs_catalogue ADD MEMBER analyste` s'exécutent sans erreur `15151`. |

### 1.4 Classification exhaustive des 70 exercices et modes d'interaction par classe

Les **70 exercices** de `09-annexes/C-exercices/01..08.md` (`13 ⭐`, `32 ⭐⭐`, `25 ⭐⭐⭐` — en incluant `3.11 Défi de synthèse`) se répartissent en **4 classes d'exécutabilité** pilotant l'interface et le routage moteur :

| Série | Fichier source | Nb ex. | `⭐` | `⭐⭐` | `⭐⭐⭐` | Classe A (Conceptuel) | Classe B (`SELECT` `Boutique`) | Classe C (DDL/DML `Boutique`) | Classe D (T-SQL 2022+ / Admin) | `💡 Indice` natifs |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **C.1** | `01-introduction.md` | **6** | 2 | 3 | 1 | **6** (`1.1`–`1.6`) | 0 | 0 | 0 | **2** (`1.1`, `1.6`) |
| **C.2** | `02-ddl-dml.md` | **9** | 4 | 4 | 1 | **2** (`2.8`, `2.9`) | 0 | **7** (`2.1`–`2.7`) | 0 | **1** (`2.5`) |
| **C.3** | `03-select.md` | **11** | 3 | 5 | 3 | 0 | **11** (`3.1`–`3.11`) | 0 | 0 | **0** |
| **C.4** | `04-requetage-avance.md` | **10** | 1 | 3 | 6 | 0 | **10** (`4.1`–`4.10`) | 0 | 0 | **0** |
| **C.5** | `05-programmabilite.md` | **10** | 1 | 4 | 5 | 0 | **1** (`5.3`) | 0 | **9** (`5.1`–`5.2`, `5.4`–`5.10`) | **0** |
| **C.6** | `06-transactions.md` | **7** | 1 | 2 | 4 | **3** (`6.5`–`6.7`) | 0 | 0 | **4** (`6.1`–`6.4`) | **0** |
| **C.7** | `07-performance.md` | **9** | 1 | 6 | 2 | **3** (`7.5`, `7.6`, `7.9`) | **1** (`7.3`) | 0 | **5** (`7.1`–`7.2`, `7.4`, `7.7`–`7.8`) | **0** |
| **C.8** | `08-sujets-complementaires.md` | **8** | 0 | 5 | 3 | 0 | 0 | 0 | **8** (`8.1`–`8.8`) | **0** |
| **Total** | **8 fichiers** | **70** | **13** | **32** | **25** | **14 (20,0 %)** | **23 (32,9 %)** | **7 (10,0 %)** | **26 (37,1 %)** | **3 (4,3 %)** |

#### Modes d'interaction UI dédiés par classe d'exercices

1. **Classe A — Validateur conceptuel interactif (`14` exercices : `1.1`–`1.6`, `2.8`–`2.9`, `6.5`–`6.7`, `7.5`–`7.6`, `7.9`) :**
   - Aucun moteur SQL requis (`conceptual-quiz`). L'éditeur SQL est remplacé dans le panneau droit par le widget adapté à la tâche :
     - **Tri / classification binaire** (`1.1` Donnée vs Information, `1.4` SGBD vs SGBDR) ;
     - **Constructeur de schéma PK/FK/N:M** (`1.2` entités/attributs, `1.3` cardinalités `1:1`/`1:N`/`N:M`, `1.5` rôle de `ClientID`, `1.6` table de jonction `Inscriptions`) ;
     - **Diagnostic de contraintes, d'anomalies et d'architecture** (`2.8` `CK_Produits_Prix` & `UQ_Clients_Email`, `2.9` `DELETE` vs `TRUNCATE`, `6.5` appariement ACID, `6.6` *non-repeatable read* ↔ `REPEATABLE READ`, `6.7` deadlock `1205`, `7.5` Seek vs Scan, `7.6` risques `SELECT *`, `7.9` mode `FULL` sans `BACKUP LOG`).
2. **Classe B — Bac à sable `SELECT` sur `Boutique` (`23` exercices : `3.1`–`3.11`, `4.1`–`4.10`, `5.3`, `7.3`) :**
   - Éditeur T-SQL interactif avec double exécution hybride : aperçu immédiat client (`tsql-wasm-preview` avec badge explicite si activé) et validation autoritaire SQL Server 2022 (`tsql-mssql-docker`).
   - Cas particulier `7.3` (SARGability) : affiche en plus une comparaison *Avant / Après* (`YEAR(DateCommande)` → `Index Scan` vs plage `>=` / `<` → `Index Seek`) sur jeu étendu / `WideWorldImporters`.
3. **Classe C — Bac à sable DDL/DML éphémère sur `Boutique` (`7` exercices : `2.1`–`2.7`) :**
   - Session SQL Server 2022 isolée avec bouton `Réinitialiser Boutique` et restauration automatique d'état entre validations.
   - Gestion du scénario pédagogique `2.7` en 2 étapes : l'apprenant constate d'abord l'erreur réelle `FK_Lignes_Commandes` sur `DELETE FROM Commandes WHERE CommandeID = 7`, puis exécute la suppression ordonnée enfant (`LignesCommande`) → parent (`Commandes`).
4. **Classe D — Bac à sable T-SQL 2022+ & Administration (`26` exercices : `5.1`–`5.2`, `5.4`–`5.10`, `6.1`–`6.4`, `7.1`–`7.2`, `7.4`, `7.7`–`7.8`, `8.1`–`8.8`) :**
   - Éditeur multi-lots (`GO` supporté côté serveur via découpage de lots), capture des flux `PRINT`, messages `ERROR_NUMBER()`/`ERROR_MESSAGE()`, paramètres `OUTPUT`, inspection catalogue `sys.indexes` / `sys.views` / `sys.triggers` / `sys.database_permissions`, rendu formaté JSON (`8.1`–`8.3`) et XML (`8.4`), et lecture des plans `SHOWPLAN_XML` + `STATISTICS IO`.

---

## 2. Pipeline d'évaluation et boucle de feedback immédiat en 5 étapes

Chaque soumission dans l'Écran 3 traverse un pipeline déterministe en **5 étapes** conçu pour prévenir les erreurs classiques du cours dès la frappe, garantir l'isolation des exécutions, et transformer chaque échec en apprentissage actionnable.

```text
  [Requête T-SQL Apprenant]
             │
             ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ Étape 1 : Lint statique & AST T-SQL côté client (< 5 ms)            │
  │  • Bloque/avertit : = NULL, UPDATE/DELETE sans WHERE, SELECT *,     │
  │    YEAR() dans WHERE, préfixe sp_, mots réservés, INSERT sans cols  │
  └──────────┬──────────────────────────────────────────────────────────┘
             │ (si exécutable)
             ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ Étape 2 : Exécution isolée & réinitialisation déterministe          │
  │  • Routage Niveau 2 (tsql-wasm-preview) ou Niveau 3 (Docker MSSQL)  │
  │  • Schéma éphémère / snapshot, timeout 5 s, TOP 1000, rollback auto │
  └──────────┬──────────────────────────────────────────────────────────┘
             │
             ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ Étape 3 : Comparateur multi-oracles                                 │
  │  • Résultats (ensembliste vs ordonné) + AST conjoint (ex. 3.4)      │
  │  • DDL/DML : sys.* + diff état + test FK (2.7)                      │
  │  • Classe D : PRINT, OUTPUT, ERROR_*, SHOWPLAN_XML, STATISTICS IO   │
  └──────────┬──────────────────────────────────────────────────────────┘
             │
        ┌────┴────┐
        │ Échec ? │──Oui──► Étape 4 : Déblocage progressif 💡 Indice (1→2→3)
        └────┬────┘
             │ Réussite (ou consultation explicite du corrigé)
             ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ Étape 5 : Feedback immédiat 🧠 Explication + §x.y.z + XP & Badges   │
  │  • Statut ✅/❌/⚠️ + diff tabulaire + +40/+75/+120 XP + badge       │
  └─────────────────────────────────────────────────────────────────────┘
```

### 2.1 Étape 1 — Lint statique et analyse AST T-SQL côté client (`< 5 ms`)

Avant tout envoi réseau au conteneur Docker (ou à `sql.js`), un parseur AST T-SQL léger exécuté dans un Web Worker inspecte la requête en moins de `5 ms` et applique **7 règles tirées directement des modules M2, M3, M5, M7 et de l'Annexe F** :

| Code règle | Anti-pattern détecté dans l'AST | Sévérité & blocage | Référence cours & exercices concernés | Message immédiat affiché dans l'éditeur |
|---|---|---|---|---|
| `TSQL-01` | Comparaison `= NULL`, `!= NULL`, `<> NULL` dans `WHERE`/`ON`/`HAVING` | `warning` (ou `error` bloquante sur `3.4`) | `§3.2.5`, Ex. `3.4` | *« Comparer à `NULL` avec `=` renvoie toujours `UNKNOWN`. Utilisez `IS NULL` ou `IS NOT NULL`. »* |
| `TSQL-02` | `UPDATE` ou `DELETE` sans clause `WHERE` | `error` bloquante (sauf `6.2` où `DELETE` est encadré par `BEGIN TRAN ... ROLLBACK`) | `§2.5.2`, `§2.6.1`, Ex. `2.5`–`2.7` | *« Danger : `UPDATE`/`DELETE` sans `WHERE` affecte toutes les lignes de la table ! Ajoutez un filtre `WHERE`. »* |
| `TSQL-03` | `SELECT *` dans une requête utilisateur (hors `COUNT(*)` et `EXISTS (SELECT 1...)` ou `7.3` où l'énoncé conserve `SELECT *`) | `info` / `warning` pédagogique (`§7.6.3`) | `§3.1.2`, `§7.6.3`, Ex. `7.6` | *« `SELECT *` transfère des colonnes inutiles et fragilise les index couvrants (voir §7.6.3). Listez les colonnes utiles. »* |
| `TSQL-04` | Fonction appliquée sur une colonne dans `WHERE`/`ON` (`YEAR(col)`, `MONTH(col)`, `UPPER(col)`, `CAST(col...)`) | `warning` (et `error` bloquante sur validation `7.3`) | `§7.6.1–7.6.2`, Ex. `7.3` | *« Prédicat non-SARGable : appliquer une fonction sur la colonne empêche l'Index Seek. Préférez une plage `>=` et `<`. »* |
| `TSQL-05` | Procédure nommée `CREATE PROCEDURE sp_...` ou `dbo.sp_...` | `warning` | `Annexe F:52`, Ex. `5.5`–`5.6` | *« Le préfixe `sp_` est réservé aux procédures système dans `master` (Annexe F). Utilisez le préfixe `usp_`. »* |
| `TSQL-06` | Identifiant non échappé correspondant à un mot-clé réservé (`Order`, `User`, `Group`, `Date`, `Key`) | `error` syntaxique guidée | `Annexe F:13-46` | *« Mot réservé SQL Server utilisé comme identifiant : encadrez-le par `[...]` ou renommez-le. »* |
| `TSQL-07` | `INSERT INTO Table VALUES (...)` sans liste explicite de colonnes | `warning` (obligatoire sur `2.3`–`2.4`) | `§2.4.1`, Ex. `2.3`–`2.4` | *« Nommez toujours explicitement les colonnes ciblées dans `INSERT INTO Table (col1, col2) VALUES (...)`. »* |

### 2.2 Étape 2 — Exécution isolée et réinitialisation déterministe

1. **Isolation par session et par requête :**
   - *Dans `tsql-wasm-preview` (Niveau 2) :* chaque session détient une instance `SQL.Database` en mémoire navigateur, initialisée depuis le cliché binaire pré-compilé de `Boutique` (`~45 Ko`), et restaurée en `< 2 ms` via clonage mémoire ou `SAVEPOINT` / ré-instanciation.
   - *Dans `tsql-mssql-docker` (Niveau 3) :*
     - Pour la **Classe B (`SELECT`)** : exécution en lecture seule sous utilisateur restreint `sandbox_reader` (`DENY INSERT, UPDATE, DELETE, ALTER, CREATE`) dans une base `Boutique_RO` partagée en mémoire tampon (`buffer pool` chaud).
     - Pour les **Classes C et D (DDL/DML, triggers, procédures, index, DCL)** : attribution à la session d'un **schéma éphémère dédié** (`sandbox_<uuid>`) ou d'une base clone rapide (`CREATE DATABASE Boutique_<sid> AS COPY` / snapshot `DATABASE SNAPSHOT` restauré en `< 80 ms`), permettant d'inspecter les mutations réelles puis de réinitialiser l'état à l'identique après validation ou sur clic `Réinitialiser Boutique`.
     - Pour les **défis TCL (`6.1`–`6.4`) et `BACKUP`/`RESTORE` (`7.7`–`7.8`)** : exécution dans une base jetable dédiée par session (`Boutique_Lab_<sid>`) isolée des autres apprenants.
2. **Garde-fous d'exécution :**
   - Timeout dur de **3 000 ms** pour Classe B et **5 000 ms** pour Classe C/D ;
   - Limitation de coût d'optimiseur (`SET QUERY_GOVERNOR_COST_LIMIT`) et plafond de restitution à **1 000 lignes** (`SET ROWCOUNT` ou troncature applicative côté passerelle avec indicateur `1 000+ lignes tronquées`) ;
   - Journalisation des métriques de session : durée serveur (`ms`), nombre de lignes retournées/affectées, `STATISTICS IO` (lectures logiques / physiques) et plan XML sur demande (`M7`).

### 2.3 Étape 3 — Comparateur multi-oracles (ensembliste, ordonné, DDL/DML, programmabilité & plans)

Un simple `JSON.stringify(rows) === JSON.stringify(expected)` casserait sur la moitié des exercices T-SQL valides (ordre non imposé, alias libres, requêtes à `0` ligne, mutations DDL ou `PRINT`). Le comparateur applique donc **4 stratégies d'oracle** déclarées dans les métadonnées de chaque défi :

| Catégorie | Stratégie d'oracle | Règles d'acceptation & tolérances exactes | Exercices ciblés |
|---|---|---|---|
| **1. `result_set` (Classe B)** | Comparaison de jeu de résultats + garde-fou AST | • **Mode `unordered` (défaut)** : tri canonique des lignes côté serveur/client avant diff (ex. `3.1`, `3.2`, `3.7`, `4.1`, `4.5`, `4.6`).<br>• **Mode `ordered` (strict)** : dès que l'énoncé impose un classement (`3.5`, `3.6`, `3.8`, `3.10`, `3.11`, `4.2`, `4.4`, `4.7`, `4.8`, `4.9`).<br>• **Alias** : stricts si l'énoncé nomme les alias (`3.1` exige `Produit` et `Prix`), souples sinon (correspondance par position + type).<br>• **Garde AST conjoint** : obligatoire sur **`3.4`** (`EmployeID IS NULL` exigé car le seed retourne `0` ligne), **`4.8`** (CTE récursive `WITH ... UNION ALL` exigée), **`4.9`–`4.10`** (clause `OVER (...)` exigée) et **`7.3`** (absence de fonction sur `DateCommande` + opérateurs de plage). | Tous les **23** Classe B |
| **2. `schema_and_state_diff` (Classe C)** | Inspection catalogue `sys.*` + diff post-DML + test de contrainte | • **DDL (`2.1`–`2.2`)** : requête d'assertion sur `sys.tables`, `sys.columns`, `sys.key_constraints`, `sys.check_constraints`, `sys.default_constraints` + tests négatifs automatisés (ex. vérifier qu'un doublon d'email échoue sur `Fournisseurs`).<br>• **DML (`2.3`–`2.6`)** : diff d'état avant/après sur `Clients` / `Produits` (vérification de `NomProduit`, `PrixUnitaire` exact avec tolérance décimale `0.01`, et nombre exact de lignes modifiées).<br>• **Intégrité FK (`2.7`)** : séquence en 2 jalons validant d'abord la capture de l'erreur `547` (`FK_Lignes_Commandes`) puis la suppression conjointe `LignesCommande` + `Commandes` (`CommandeID = 7`). | Tous les **7** Classe C (`2.1`–`2.7`) |
| **3. `programmatic_probe` (Classe D)** | Capture `PRINT`/`OUTPUT`/`ERROR_*` + exécution de sonde post-création | • **Blocs (`5.1`, `5.2`, `5.10`)** : capture du flux `PRINT` et vérification des motifs numériques/textuels (`PRINT` prix moyen, `'Catalogue fourni'`, `ERROR_MESSAGE()` + `ERROR_NUMBER()`).<br>• **Objets (`5.4`–`5.9`)** : après `CREATE`, le runner exécute une **sonde de test** (`SELECT * FROM v_DetailCommandes WHERE CommandeID = 1`, `EXEC usp_CommandesParClient @ClientID = 1`, `EXEC usp_TotalCommande ... OUTPUT`, `SELECT dbo.fn_MontantLigne(3, 19.90)`, `INSERT` multi-lignes déclenchant `trg_MajStock` et vérifiant la décrémentation sur `Produits`).<br>• **TCL (`6.1`–`6.4`)** : assertions d'état final (`6.1` stock `+10`, `6.2` `ROLLBACK` restaurant `10` clients / fixture dédiée, `6.3` `@@TRANCOUNT = 0` après erreur provoquée, `6.4` stock `+5` conservé et `+999` annulé via `SAVE TRANSACTION pt1`).<br>• **JSON/XML/Temporel/DCL (`8.1`–`8.5`, `8.7`–`8.8`)** : parseur JSON/XML comparant la structure produite, requête `FOR SYSTEM_TIME` sur fixture `8.5`, et inspection `sys.database_permissions` / `sys.database_role_members` pour `8.7`–`8.8`. | **20** Classe D (`5.1`–`5.2`, `5.4`–`5.10`, `6.1`–`6.4`, `8.1`–`8.5`, `8.7`–`8.8`) |
| **4. `plan_and_catalog` (Index & Admin)** | Inspection `sys.indexes` + `SHOWPLAN_XML` + `STATISTICS IO` + validation syntaxique sécurisée | • **Index (`7.1`, `7.2`, `7.4`, `8.6`)** : vérification de `sys.indexes` + `sys.index_columns` (`is_included_column` pour `7.4`, ordre des colonnes clés pour `7.2`, type `NONCLUSTERED COLUMNSTORE` pour `8.6`) + vérification `Index Seek` dans `SHOWPLAN_XML` sur `WideWorldImporters` ou jeu de test.<br>• **Backup/Restore (`7.7`–`7.8`)** : exécution réelle vers `/var/opt/mssql/backup/` sur la base clône de session et contrôle des options (`COMPRESSION`, `CHECKSUM`, `NORECOVERY` avant `RESTORE LOG ... WITH RECOVERY`). | **6** Classe D (`7.1`–`7.2`, `7.4`, `7.7`–`7.8`, `8.6`) |

### 2.4 Étape 4 — Échelle d'indices progressifs `💡 Indice` à 3 niveaux (comblement des 67 exercices)

Sur disque, seuls **3 / 70 exercices** (`1.1`, `1.6`, `2.5`) contiennent un bloc `💡 Indice`. Pour éviter que l'apprenant bloqué ne bascule immédiatement vers le corrigé complet (`✅`), la plateforme dote les **67 exercices manquants** (et enrichit les 3 existants aux niveaux 2 et 3) d'un tiroir d'indices gradué à **3 niveaux** stocké dans le manifeste JSON du cours :

- **Niveau 1 — Directionnel (`0 %` de pénalité XP) :** Rappelle le concept clé, les tables `Boutique` impliquées et le lien direct `§x.y.z` (pour les 3 exercices dotés nativement d'un `💡 Indice`, ce niveau reprend textuellement l'indice source du cours).
- **Niveau 2 — Structurel (`-20 %` XP en mode standard, `0 %` en mode bienveillant configurable par l'équipe pédagogique) :** Révèle le squelette des clauses SQL, les jointures ou contraintes nommées à mobiliser sans donner les valeurs littérales.
- **Niveau 3 — Quasi-solution (`-20 %` XP plafonné, jamais cumulatif avec le niveau 2) :** Propose le patron T-SQL à trous (`____`) prêt à être complété par l'apprenant avant déblocage facultatif du `✅ Corrigé`.

#### Règles de complétion systématique des 67 fiches du manifeste
Chaque fiche sans `💡 Indice` natif est complétée selon une matrice déterministe par classe :
1. **Classe A (12 fiches sans indice sur 14) :** Niveau 1 = axe d'analyse (`entités`, `ACID`, `Seek/Scan`) + `§x.y.z` ; Niveau 2 = grille de questions guidées ; Niveau 3 = premier élément résolu comme amorce.
2. **Classe B (23/23 fiches) :** Niveau 1 = tables + piège dialectal ou de données (`NULL`, `ClientID = 10`, `TOP`) + `§x.y.z` ; Niveau 2 = liste ordonnée des clauses (`SELECT / FROM / JOIN / WHERE / GROUP BY / HAVING / ORDER BY`) ; Niveau 3 = squelette SQL à trous.
3. **Classe C (6 fiches sans indice sur 7) :** Niveau 1 = type d'instruction DDL/DML + contrainte à respecter (`PK`, `UQ`, `FK`, `CHECK`, `DEFAULT`) ; Niveau 2 = colonnes et ordre d'exécution ; Niveau 3 = gabarit T-SQL paramétré.
4. **Classe D (26/26 fiches) :** Niveau 1 = mot-clé T-SQL 2022+ (`OUTPUT`, `inserted`, `SAVE TRANSACTION`, `INCLUDE`, `OPENJSON`, `FOR SYSTEM_TIME`) + `§x.y.z` ; Niveau 2 = structure de bloc (`TRY/CATCH`, `CREATE OR ALTER`, transaction) ; Niveau 3 = squelette compilable à trous.

#### Catalogue de 13 exemples complets rédigés sur les 3 niveaux (couvrant Classes A, B, C et D)

| Exercice (Classe · Diff.) | Niveau 1 — Directionnel (`0 %` pénalité) | Niveau 2 — Structurel (`-20 %` standard) | Niveau 3 — Quasi-solution (à trous) |
|---|---|---|---|
| **`2.8`** Comprendre les contraintes *(A · ⭐⭐)* | Identifiez quelle colonne viole une règle métier (`PrixUnitaire`) ou une contrainte d'unicité (`Email`). Voir `§2.3`. | Vérifiez dans `Boutique` les contraintes nommées `CK_Produits_Prix` (`PrixUnitaire > 0`) et `UQ_Clients_Email` (`Email` déjà utilisé par `ClientID = 1`). | `a) Échec sur ____ (valeur -5 <= 0) ; b) Échec sur ____ (jean.dupont@email.fr déjà présent).` |
| **`2.1`** `CREATE TABLE` avec contraintes *(C · ⭐)* | Déclarez la table `Fournisseurs` avec une clé auto-incrémentée (`IDENTITY`), une contrainte d'unicité et une valeur par défaut Unicode `N'France'`. Voir `§2.2` et `§2.3`. | Utilisez `INT IDENTITY(1,1) PRIMARY KEY` pour `FournisseurID`, `NVARCHAR(100) NOT NULL` pour `Nom`, `NVARCHAR(255) UNIQUE` pour `Email`, et `DEFAULT (N'France')` pour `Pays`. | `CREATE TABLE Fournisseurs (FournisseurID INT ____ PRIMARY KEY, Nom NVARCHAR(100) ____, Email NVARCHAR(255) ____, Pays NVARCHAR(50) NOT NULL DEFAULT (____));` |
| **`2.7`** `DELETE` et intégrité référentielle *(C · ⭐⭐⭐)* | Une commande ne peut être supprimée tant que des lignes dans `LignesCommande` la référencent via `FK_Lignes_Commandes`. Voir `§2.3.2`. | Exécutez d'abord le `DELETE` direct pour observer l'erreur FK `547`, puis supprimez les lignes enfants avant de supprimer le parent. | `DELETE FROM ____ WHERE CommandeID = 7;` puis `DELETE FROM ____ WHERE CommandeID = 7;` |
| **`3.4`** Gestion des `NULL` *(B · ⭐⭐)* | Attention : tester `= NULL` renvoie `UNKNOWN` en SQL (`§3.2.5`). Et ne soyez pas surpris si le résultat sur `Boutique` comporte `0` ligne ! | Ciblez `Commandes` et filtrez `EmployeID` avec l'opérateur dédié aux valeurs absentes (`IS NULL`). | `SELECT CommandeID, ClientID FROM Commandes WHERE EmployeID ____;` |
| **`3.6`** `TOP` *(B · ⭐⭐)* | Pour obtenir les 3 produits les plus chers, limitez le résultat après avoir trié par prix décroissant (`§3.3.2`). | Combinez la clause T-SQL `TOP (3)` juste après `SELECT` avec un `ORDER BY PrixUnitaire DESC`. | `SELECT ____ (3) NomProduit, PrixUnitaire FROM Produits ORDER BY ____ DESC;` |
| **`4.2`** `LEFT JOIN` *(B · ⭐⭐)* | Pour conserver `Camille Garcia` (`ClientID = 10`, qui n'a aucune commande), partez de `Clients` avec une jointure externe gauche et comptez `cmd.CommandeID` plutôt que `*`. Voir `§4.1.3`. | Structure : `Clients LEFT JOIN Commandes` → `GROUP BY c.Nom, c.Prenom` → `COUNT(cmd.CommandeID)` → `ORDER BY NbCommandes DESC`. | `SELECT c.Nom, c.Prenom, COUNT(____) AS NbCommandes FROM Clients AS c ____ Commandes AS cmd ON cmd.ClientID = c.ClientID GROUP BY ____ ORDER BY NbCommandes DESC;` |
| **`4.4`** Auto-jointure (`Employes`) *(B · ⭐⭐⭐)* | Joignez la table `Employes` à elle-même sous deux alias (`e` pour l'employé, `m` pour son manager) en conservant la directrice générale (`ManagerID IS NULL`). Voir `§4.1.7`. | Utilisez `LEFT JOIN Employes AS m ON e.ManagerID = m.EmployeID` et concaténez prénom + nom avec `+` en T-SQL. | `SELECT e.Prenom + ' ' + e.Nom AS Employe, m.Prenom + ' ' + m.Nom AS Manager FROM Employes AS e ____ Employes AS m ON e.____ = m.____ ORDER BY Manager;` |
| **`4.8`** CTE récursive *(B · ⭐⭐⭐)* | Construisez une CTE `Hierarchie` en deux parties reliées par `UNION ALL` : l'ancre (`ManagerID IS NULL`, niveau `1`) puis la récursion (`e.ManagerID = h.EmployeID`). Voir `§4.3.3`. | En T-SQL, on écrit `WITH Hierarchie AS (...)` (sans mot-clé `RECURSIVE`), en incrémentant `h.Niveau + 1` dans le second `SELECT`. | `WITH Hierarchie AS (SELECT EmployeID, Nom, Prenom, ManagerID, 1 AS Niveau FROM Employes WHERE ____ UNION ALL SELECT e.EmployeID, e.Nom, e.Prenom, e.ManagerID, ____ FROM Employes AS e JOIN Hierarchie AS h ON ____) SELECT Niveau, Prenom, Nom FROM Hierarchie ORDER BY Niveau, Nom;` |
| **`5.6`** Procédure avec paramètre `OUTPUT` *(D · ⭐⭐⭐)* | Déclarez un second paramètre suivi du mot-clé `OUTPUT` pour renvoyer la somme `Quantite * PrixUnitaire` de `LignesCommande`. Voir `§5.5.2`. | Assignez `@Total = SUM(...)` dans le corps de `CREATE OR ALTER PROCEDURE usp_TotalCommande`, puis testez avec `DECLARE @resultat` et `EXEC ... OUTPUT`. | `CREATE OR ALTER PROCEDURE usp_TotalCommande @CommandeID INT, @Total DECIMAL(12,2) ____ AS BEGIN SET NOCOUNT ON; SELECT @Total = SUM(____) FROM LignesCommande WHERE CommandeID = @CommandeID; END;` |
| **`5.9`** Trigger `AFTER INSERT` *(D · ⭐⭐⭐)* | Dans SQL Server, les lignes insérées sont accessibles dans la table virtuelle `inserted`. Pensez au cas multi-lignes via une jointure ! Voir `§5.7.2` et `§5.7.3`. | Déclenchez `AFTER INSERT` sur `LignesCommande` et mettez à jour `Produits AS p` en soustrayant `i.Quantite` via `JOIN inserted AS i ON i.ProduitID = p.ProduitID`. | `CREATE OR ALTER TRIGGER trg_MajStock ON LignesCommande AFTER ____ AS BEGIN SET NOCOUNT ON; UPDATE p SET p.Stock = p.Stock - ____ FROM Produits AS p JOIN ____ AS i ON i.ProduitID = p.ProduitID; END;` |
| **`6.3`** Atomicité métier `TRY/CATCH` *(D · ⭐⭐⭐)* | Encadrez `BEGIN TRANSACTION` et `COMMIT TRANSACTION` dans un bloc `BEGIN TRY ... END TRY` et annulez dans `BEGIN CATCH` si `@@TRANCOUNT > 0`. Voir `§6.2` et `§5.3`. | Insérez la ligne `(5, 3, 2, 19.90)` dans `LignesCommande` puis décrémentez `Stock` de `2` pour `ProduitID = 3` ; dans `CATCH`, testez `IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;`. | `BEGIN TRY BEGIN TRANSACTION; INSERT INTO LignesCommande ...; UPDATE Produits SET Stock = Stock - 2 WHERE ProduitID = 3; ____ TRANSACTION; END TRY BEGIN CATCH IF ____ > 0 ____ TRANSACTION; END CATCH;` |
| **`7.3`** SARGability *(B · ⭐⭐⭐)* | Pour que l'optimiseur réalise un `Index Seek` sur `DateCommande`, la colonne ne doit être enveloppée dans aucune fonction (`YEAR()`). Voir `§7.6.1` et `§7.6.2`. | Remplacez `YEAR(DateCommande) = 2025` par une borne inférieure inclusive (`>= '2025-01-01'`) et une borne supérieure exclusive (`< '2026-01-01'`). | `SELECT * FROM Commandes WHERE DateCommande ____ '2025-01-01' AND DateCommande ____ '2026-01-01';` |
| **`8.3`** `OPENJSON` *(D · ⭐⭐⭐)* | Utilisez la fonction table `OPENJSON(@produits)` suivie d'une clause `WITH (...)` pour projeter les propriétés JSON en colonnes typées. Voir `§8.2.3`. | Dans `WITH (...)`, déclarez `nom NVARCHAR(50) '$.nom'` et `prix DECIMAL(10,2) '$.prix'`. | `SELECT * FROM ____(@produits) WITH (nom NVARCHAR(50) '____', prix DECIMAL(10,2) '____');` |

### 2.5 Étape 5 — Feedback immédiat `🧠 Explication`, renvois `§x.y.z`, XP et badges

Dès que l'étape 3 se termine, la zone de feedback immédiat affiche :
1. **Le verdict structuré :**
   - `✅ Défi réussi` (`#047857` sur `#ECFDF5`) — uniquement si l'oracle autoritaire valide la soumission ;
   - `⚡ Aperçu local validé — Certifiez sur SQL Server 2022` (`#1D4ED8` sur `#EFF6FF`) — lorsqu'un essai Classe B passe sur `tsql-wasm-preview` avant soumission au moteur autoritaire ;
   - `❌ Écart détecté` (`#BE123C` sur `#FFF1F2`) — accompagné du diff tabulaire (`Lignes en trop`, `Lignes manquantes`, `Colonnes/ordre incorrect`) ou de l'erreur SQL Server traduite en français (`547` violation FK, `2627` violation `UNIQUE`, `515` `NULL` interdit, `207` nom de colonne invalide) ;
   - `⚠️ Avertissement lint` (`#B45309` sur `#FFFBEB`) — en cas d'anti-pattern non bloquant (`SELECT *`, `sp_`).
2. **La remédiation `🧠 Explication` & `§x.y.z` :** Affichage automatique du bloc `🧠 Explication` issu de `C-exercices/01..08.md`, avec liens cliquables ouvrant la sous-section exacte du cours (`§4.3.3`, `§7.6.1`, etc.) ou l'annexe pertinente (`Annexe D`, `Annexe F`) dans le tiroir latéral sans perdre le code saisi.
3. **L'attribution XP & Badges (strictement alignée sur `03-parcours-gamification-xp-badges-quiz.md`) :**
   - Barème verrouillé par difficulté (attribué une seule fois par défi réussi pour prévenir tout farming) :
     - **`⭐` (`13` exercices)** = **`+40 XP`** (`+32 XP` si indice niveau 2/3 utilisé en mode standard) ;
     - **`⭐⭐` (`32` exercices)** = **`+75 XP`** (`+60 XP` si indice niveau 2/3 utilisé en mode standard) ;
     - **`⭐⭐⭐` (`25` exercices)** = **`+120 XP`** (`+96 XP` si indice niveau 2/3 utilisé en mode standard) ;
     - *Mode bienveillant (configurable par l'équipe pédagogique en `03-*`) :* conserve **`100 %`** de l'XP même après usage d'un indice.
   - Déclenchement en temps réel des **badges transversaux** associés aux défis SQL :
     - **`Gardien de Boutique`** : réussir 100 % des défis portant sur les 6 tables de `Boutique` sans contourner l'intégrité référentielle (`2.7` inclus) ;
     - **`Maître SARGable`** : réussir le défi `7.3` + `100 %` au quiz SARGability (`§7.6`) ;
     - **`Architecte ACID`** : maîtriser `6.1`–`6.4` + sans-faute sur les défis conceptuels `6.5`–`6.7` ;
     - **`Spécialiste Récursif`** : résoudre le défi **`4.8`** (CTE récursive sur `Employes.ManagerID`) **sans utiliser d'indice**.

---

## 3. Comparaison argumentée : Moteur SQL réel vs moteur simulé (`C4.3`)

Le choix du moteur d'exécution conditionne directement la crédibilité pédagogique d'une formation intitulée **« MS SQL Server & T-SQL »**. L'évaluation ci-dessous confronte les deux approches pures sur les **70 exercices vérifiés** du dépôt.

### 3.1 Option A — Moteur simulé côté navigateur (`sql.js` / SQLite WASM, `PGlite`, `AlaSQL`)

#### Avantages indéniables pour l'expérience apprenant
- **Coût d'hébergement nul (`0 €`)** : déploiement possible en pur statique (GitHub Pages, Cloudflare Pages, Vercel, Netlify).
- **Latence imperceptible (`< 10 ms`)** : chaque frappe ou exécution d'essai s'évalue localement dans un Web Worker sans aller-retour réseau.
- **Fonctionnement 100 % hors-ligne** et réinitialisation mémoire instantanée (`< 2 ms`) sans risque de fuite entre utilisateurs.

#### Limites factuelles prouvées sur les 70 exercices du cours pilote
L'analyse directe du code SQL des `70` exercices montre qu'un moteur simulé pur (`sql.js` / SQLite WASM, `PGlite` PostgreSQL WASM, ou `AlaSQL`) souffre d'incompatibilités critiques :

1. **En Classe B (`23` exercices `SELECT` sur `Boutique`) — `5` échecs ou corruptions strictes sous `sql.js` brut :**
   - **Littéraux Unicode `N'...'` (`3.3`, `5.3`) :** SQLite rejette `N'Paris'`, `N'M%'`, `N'Économique'` avec une erreur de syntaxe (`near "'Paris'": syntax error`). Or `boutique-creation.sql` et `C-exercices` utilisent `N'...'` systématiquement pour enseigner `NVARCHAR`.
   - **Limitation `TOP (n)` (`3.6`) :** `SELECT TOP (3) NomProduit...` échoue en SQLite (qui impose `LIMIT 3` en fin de requête) ainsi que `OFFSET ... FETCH NEXT` (ANSI/T-SQL, § 3.3.3).
   - **Concaténation de chaînes `+` (`4.3`, `4.4`) — PIÈGE SILENCIEUX :** En T-SQL, `cl.Nom + ' ' + cl.Prenom` concatène deux chaînes. En SQLite, l'opérateur `+` est **exclusivement arithmétique** : il convertit `'Dupont'` et `'Jean'` en `0`, additionne `0 + 0 + 0`, et **retourne silencieusement `0` sur toutes les lignes sans aucune erreur !** Un débutant verrait sa requête exécutée sans alerte avec des colonnes remplies de `0`.
   - **Asymétrie SARGability (`7.3`) et portabilité (`4.8`–`4.10`) :** Sur `7.3`, la requête anti-pattern de l'énoncé (`WHERE YEAR(DateCommande) = 2025`) échoue en SQLite (pas de fonction `YEAR()`, remplacée par `strftime('%Y', ...)`), alors que la solution SARGable (`>=` / `<`) réussit — masquant le vrai sujet qui est la différence `Index Scan` vs `Index Seek`. Sur `4.8`, `WITH Hierarchie AS (... UNION ALL ...)` s'exécute nativement en SQLite sans `RECURSIVE` (`RECURSIVE` étant optionnel en SQLite mais requis pour la portabilité ANSI/PostgreSQL), tandis que `4.9` (`ROW_NUMBER() OVER (...)`) et `4.10` (`SUM(...) OVER (ROWS UNBOUNDED PRECEDING)`) imposent impérativement une compilation SQLite `>= 3.25.0`.
   - *Quid de `PGlite` (PostgreSQL WASM) ou `AlaSQL` ?* `PGlite` (`~3 Mo` compressé) améliore la conformité ANSI/fenêtrage mais **échoue toujours** sur `TOP (3)`, `N'...'` (interprété comme *bit string* invalide en PostgreSQL !), `+` concaténation, `IDENTITY(1,1)`, `SYSDATETIME()`, `DECLARE`/`TRY-CATCH`, `OPENJSON`/`FOR XML` et `Columnstore`. `AlaSQL` souffre d'un parseur permissif aux comportements divergents sur les `NULL`, sous-requêtes corrélées et CTE récursives.

2. **En Classe C (`7` exercices DDL/DML : `2.1`–`2.7`) — `7 / 7` échecs ou faux positifs :**
   - `2.1` échoue sur `INT IDENTITY(1,1)`, `NVARCHAR(100)`, `DEFAULT (N'France')` (SQLite exige `INTEGER PRIMARY KEY AUTOINCREMENT`).
   - `2.2` échoue sur `SYSDATETIME()` (`ALTER TABLE Produits ADD DateAjout DATE NOT NULL DEFAULT (CAST(SYSDATETIME() AS DATE))`).
   - `2.3`–`2.6` échouent sur les littéraux `N'...'`.
   - **`2.7` — faux positif grave :** SQLite désactive `PRAGMA foreign_keys` par défaut (`OFF`). Sans activation explicite, `DELETE FROM Commandes WHERE CommandeID = 7;` **réussirait à tort** au lieu de lever l'erreur d'intégrité référentielle `FK_Lignes_Commandes` qui constitue tout l'objet de l'exercice.

3. **En Classe D (`26` exercices programmabilité, TCL, index, admin, extensions) — `26 / 26` échecs :**
   - Aucune prise en charge dans `sql.js`/`PGlite`/`AlaSQL` des constructions cœur de SQL Server :
     - Variables et lots : `DECLARE @var`, `SET @var`, `PRINT`, séparateur de lot `GO` (`5.1`, `5.2`, `5.4`, `5.6`, `8.2`, `8.3`) ;
     - Contrôle et gestion d'erreurs : `IF ... ELSE`, `BEGIN TRY ... END TRY BEGIN CATCH ... END CATCH`, `ERROR_NUMBER()`, `ERROR_MESSAGE()`, `THROW` / `RAISERROR` (`5.2`, `5.10`, `6.3`) ;
     - Objets programmables T-SQL : `CREATE OR ALTER PROCEDURE ... OUTPUT`, `EXEC`, `RETURNS TABLE`, `CREATE OR ALTER TRIGGER ... AFTER INSERT` + table virtuelle **`inserted`**, `UPDATE ... FROM ... JOIN` (`5.5`–`5.9`) ;
     - Transactions T-SQL : `@@TRANCOUNT`, `SAVE TRANSACTION pt1` / `ROLLBACK TRANSACTION pt1` (`6.3`, `6.4`) ;
     - Indexation & admin : `CREATE NONCLUSTERED INDEX ... INCLUDE (...)`, `NONCLUSTERED COLUMNSTORE INDEX`, `BACKUP DATABASE ... WITH COMPRESSION, CHECKSUM`, `RESTORE DATABASE ... WITH NORECOVERY`, `RESTORE LOG ... WITH RECOVERY` (`7.1`, `7.2`, `7.4`, `7.7`, `7.8`, `8.6`) ;
     - Extensions T-SQL 2022+ & DCL : `FOR JSON PATH`, `JSON_VALUE`, `OPENJSON ... WITH`, `FOR XML PATH('Produit'), ROOT('Produits')`, `FOR SYSTEM_TIME AS OF`, `GRANT`/`DENY`/`REVOKE`, `CREATE ROLE ... ALTER ROLE ... ADD MEMBER` (`8.1`–`8.8`) ;
     - Plans d'exécution et statistiques : `SET SHOWPLAN_XML ON`, `SET STATISTICS IO ON` (`M7`).

### 3.2 Option B — Moteur SQL Server 2022 réel conteneurisé (`mcr.microsoft.com/mssql/server:2022-latest`)

#### Fidélité pédagogique totale
L'image Docker officielle `mcr.microsoft.com/mssql/server:2022-latest` (documentée dans `09-annexes/A-guide-installation.md:66-74`) exécute le **véritable moteur SQL Server 2022** :
- **100 % des 56 exercices exécutables (`23 B + 7 C + 26 D`)** fonctionnent sans réécriture dialectale ;
- Comportement authentique des types (`DECIMAL(10,2)`, `DATETIME2`, `NVARCHAR`), des contraintes nommées (`PK_`, `FK_`, `UQ_`, `CK_`, `DF_`), de `TRY/CATCH`/`THROW`, des triggers `inserted`/`deleted`, du DCL et des tables temporelles ;
- Restitution de **vrais plans `SHOWPLAN_XML`** (`Index Seek` vs `Index Scan`, `Key Lookup`, `Hash/Nested Loops/Merge Join`) et de **`STATISTICS IO`** sur `WideWorldImporters`.

#### Contraintes opérationnelles, matérielles et sécuritaires
Déployer uniquement un conteneur SQL Server 2022 pour chaque requête pose en revanche **4 défis d'ingénierie majeurs** :
1. **Empreinte matérielle & portabilité poste de développement :**
   - `A-guide-installation.md:62, 191` documente un minimum strict de **`>= 2 Go` de RAM** par instance SQL Server 2022 Linux.
   - Depuis le **retrait d'Azure SQL Edge en septembre 2025** (`A-guide-installation.md:92`), aucune image ARM64 native n'existe pour Apple Silicon : l'exécution locale impose l'émulation x86/amd64 via Rosetta 2, avec surcoût mémoire et démarrage à froid (`15–30 s`).
   - *(Note outillage : `09-annexes/A-guide-installation.md:128` acte également le retrait d'Azure Data Studio le **28 février 2026**, confirmant **VS Code + extension MSSQL** et SSMS comme clients locaux officiels.)*
2. **Latence UX et coût d'infrastructure :**
   - Chaque exécution passe par une passerelle API (`React → BFF Node/Go → pool TDS/mssql → Docker`), ajoutant **`80–250 ms`** de latence réseau/TDS, et nécessite un serveur VPS/cloud (`>= 4 Go RAM`, ~15–40 €/mois pour une cohorte de 50–100 apprenants actifs) incompatible avec un hébergement 100 % statique gratuit.
3. **Surface de sécurité critique (exécution de SQL arbitraire) :**
   - Un apprenant peut soumettre `EXEC xp_cmdshell`, `OPENROWSET`, `WAITFOR DELAY '00:05:00'`, une boucle `WHILE 1=1`, un `CROSS JOIN` explosif ou `DROP DATABASE Boutique`.
   - Exige un durcissement strict : `xp_cmdshell` & `Ad Hoc Distributed Queries` désactivés, comptes applicatifs sans privilège `sysadmin`/`dbcreator`, liste noire AST sur `WAITFOR`/`SHUTDOWN`/`DBCC` non autorisés, `QUERY_GOVERNOR_COST_LIMIT`, timeout de requête `3–5 s`, et conteneur réseau isolé sans sortie Internet.
4. **Complexité de réinitialisation et gestion des 4 fixtures Classe D :**
   - Les exercices `2.1`–`2.7` et `5.4`–`8.8` modifient le schéma ou les données. Le backend doit gérer l'isolation par session (`sandbox_<sid>` / snapshot de base) et appliquer automatiquement les 4 fixtures (`6.2`, `7.7`–`7.8` mappage `/var/opt/mssql/backup/`, `8.5` `SYSTEM_VERSIONING = ON`, `8.7`–`8.8` utilisateur `analyste`).

### 3.3 Matrice comparative multi-critères

| Critère d'évaluation | Option A — Moteur simulé navigateur (`sql.js` / SQLite WASM) | Option A+ — `sql.js` + transpileur T-SQL → SQLite borné | Option B — SQL Server 2022 Docker seul (`mcr.microsoft.com/mssql/server:2022-latest`) | **Option C — Architecture Hybride 4 niveaux (Recommandée)** |
|---|---|---|---|---|
| **Couverture Classe A (`14` ex.)** | 100 % (via UI dédiée) | 100 % (via UI dédiée) | Surdimensionné (pas de SGBD utile) | **100 %** (Niveau 1 client instantané) |
| **Couverture Classe B (`23` ex.)** | **78 % (`18/23`)** — 5 échecs/corruptions (`3.3`, `3.6`, `4.3`, `4.4`, `5.3`) | **100 % aperçu** (si transpileur typé + SQLite `>= 3.25`), mais pas de vrai plan T-SQL | **100 %** (avec latence réseau systématique) | **100 %** (`< 15 ms` aperçu local + certification SQL Server 2022) |
| **Couverture Classe C (`7` ex.)** | **0 % (`0/7`)** | Partielle (~57 %, pas de `IDENTITY`/`SYSDATETIME`/`CK` complets) | **100 % (`7/7`)** | **100 % (`7/7`)** via Niveau 3 (+ mode dégradé AST en Niveau 4) |
| **Couverture Classe D (`26` ex.)** | **0 % (`0/26`)** | **0 % (`0/26`)** | **100 % (`26/26`)** + `WideWorldImporters` | **100 % (`26/26`)** via Niveau 3 (+ mode dégradé AST en Niveau 4) |
| **Fidélité dialectale T-SQL 2022+** | Faible (risque `+` → `0` silencieux) | Moyenne (badge dialectal requis pour éviter la confusion) | **100 % authentique** | **100 % authentique** sur moteur autoritaire |
| **Plans `SHOWPLAN_XML` & `STATISTICS IO`** | Impossible (plans SQLite `EXPLAIN QUERY PLAN` trompeurs) | Impossible | **Natifs et exacts** (`Index Seek` vs `Scan`) | **Natifs et exacts** (Niveau 3) |
| **Latence UX perçue** | **`< 10 ms`** | **`< 15 ms`** | `80–250 ms` (+ cold start si veille) | **`< 5 ms` (lint) / `< 15 ms` (aperçu B) / `80–250 ms` (certification)** |
| **Sécurité & isolation** | Native (mémoire navigateur isolée) | Native (mémoire navigateur isolée) | Critique (durcissement `xp_cmdshell`, timeout, pool sessions) | **Défense en profondeur** (lint client + sandbox Docker durcie) |
| **Coût d'infrastructure** | **0 €** (hébergement statique) | **0 €** (hébergement statique) | Élevé dès le jour 1 (`>= 2 Go RAM` permanent) | **Modulaire** : `0 €` en Phase 1 (statique) → ~15–30 €/mois en Phase 2 |
| **Mode hors-ligne** | Oui (Classe B partielle) | Oui (Classe B complète) | Non (API requise) | **Oui** (Niveau 1 + Niveau 2 + Niveau 4 déclaratif) |

---

## 4. Recommandation tranchée et feuille de route : Option C — Architecture Hybride à 4 niveaux (`C4.4`)

### 4.1 Justification pédagogique, technique et opérationnelle du choix hybride

Nous rejetons les deux extrêmes purs pour trois raisons vérifiables :
1. **Pourquoi refuser l'Option A pure (`sql.js` seul) :** Une formation certifiante sur **MS SQL Server & T-SQL** ne peut pas laisser échouer **38 exercices sur 56 exécutables** (dont **100 % des modules M5, M6 et M8** et **6/9 de M7**), ni corrompre silencieusement les calculs `4.3` et `4.4` en `0`.
2. **Pourquoi refuser l'Option B pure (SQL Server Docker pour tout) :** Envoyer chaque frappe de `SELECT *` ou `= NULL`, ou les `14` exercices conceptuels de Classe A, vers un conteneur gourmand (`>= 2 Go RAM`) dégrade la réactivité pédagogique, alourdit la facture serveur et bloque tout déploiement léger / hors-ligne en établissement ou en poste étudiant.
3. **Pourquoi l'Option C Hybride à 4 niveaux s'impose :**
   - Elle offre un **feedback instantané (`< 5 ms`)** sur les erreurs T-SQL les plus fréquentes via l'AST client ;
   - Elle exploite `sql.js` **uniquement là où il est fiable** (aperçu rapide Classe B sous contrôle d'une liste d'autorisation et d'un transpileur typé par le schéma `Boutique`) tout en affichant **un badge dialectal transparent** évitant d'induire de faux réflexes SQLite ;
   - Elle réserve le conteneur **SQL Server 2022 Docker** à ce que lui seul sait faire : exécution authentique T-SQL (`Boutique` + `WideWorldImporters`), certification XP officielle, triggers `inserted`, transactions `SAVE TRANSACTION`, `OPENJSON`/`FOR XML`, DCL et `SHOWPLAN_XML` ;
   - Elle garantit une **continuité de service** grâce à un mode dégradé hors-ligne et à un déploiement progressif en **2 phases**.

### 4.2 Architecture détaillée des 4 niveaux et routage des défis

```text
  Requête / Réponse Apprenant (Écran 3)
          │
          ▼
  ┌──────────────────────────────────────────────────────────────────────┐
  │ NIVEAU 1 — Client Always-On (< 5 ms)                                 │
  │  • Classe A (14 ex.) : validation conceptuelle locale                │
  │  • Classes B/C/D (56 ex.) : AST & Lint TSQL-01..TSQL-07              │
  └───────┬──────────────────────────────────────────────────────────────┘
          │
          ├──► Classe B (23 ex.) & API Docker absente ou mode "Aperçu rapide"
          │       ▼
          │    ┌─────────────────────────────────────────────────────────┐
          │    │ NIVEAU 2 — `tsql-wasm-preview` (`sql.js` ≥ 3.25)        │
          │    │  • Whitelist par ID + `PRAGMA foreign_keys = ON`        │
          │    │  • Transpileur typé `Boutique` :                        │
          │    │      N'...' → '...' | TOP(n) → LIMIT n | str + str → || │
          │    │  • Badge UI obligatoire : "Aperçu local (SQLite WASM)"  │
          │    └─────────────────────────────────────────────────────────┘
          │
          ├──► Classes B (certification), C (7 ex.), D (26 ex.) & API disponible
          │       ▼
          │    ┌─────────────────────────────────────────────────────────┐
          │    │ NIVEAU 3 — `tsql-mssql-docker` (SQL Server 2022)        │
          │    │  • `mcr.microsoft.com/mssql/server:2022-latest`         │
          │    │  • `Boutique` (RO pour B / schémas éphémères pour C-D)  │
          │    │  • `WideWorldImporters` + 4 fixtures (6.2,7.7,8.5,8.7)  │
          │    │  • Oracles complets + `SHOWPLAN_XML` + `STATISTICS IO`  │
          │    └─────────────────────────────────────────────────────────┘
          │
          └──► Classes C/D si API Docker indisponible (déploiement statique)
                  ▼
               ┌─────────────────────────────────────────────────────────┐
               │ NIVEAU 4 — Mode dégradé hors-ligne                      │
               │  • Validation structurelle AST T-SQL (mots-clés/ordre)  │
               │  • Aperçu déclaratif du résultat attendu + diff guidé   │
               │  • Bouton "Copier pour SQL Server local (Annexe A)"     │
               └─────────────────────────────────────────────────────────┘
```

#### Règles strictes du transpileur typé T-SQL → SQLite (Niveau 2)
Afin de ne jamais introduire de régression silencieuse sur `sql.js` (`>= 3.25.0`), le Niveau 2 n'est activé que sur les `23` exercices Classe B listés explicitement et applique des réécritures AST **prouvées par le typage de `Boutique`** :
1. **`N'...'` → `'...'`** : suppression du préfixe Unicode sur les littéraux chaîne (débloque `3.3`, `5.3` et toute requête élève respectant les conventions `N'...'` du cours).
2. **`SELECT TOP (n)` → `LIMIT n`** (hors `WITH TIES` / `PERCENT`, qui basculent automatiquement vers Niveau 3) : déplace la limite en fin de requête (débloque `3.6`).
3. **`exprA + exprB` → `exprA || exprB` (uniquement si typage chaîne)** : grâce au catalogue typé `Boutique` (ex. `Clients.Nom`, `Clients.Prenom`, `Employes.Nom`, `Employes.Prenom` sont `NVARCHAR`), le transpileur réécrit `+` en `||` uniquement lorsque l'une des deux opérandes est une colonne `NVARCHAR` ou un littéral chaîne `'...'` — **préservant l'addition arithmétique sur `Quantite * PrixUnitaire` ou `Stock + 10`** et éliminant le bug `0` silencieux sur `4.3` et `4.4`.
4. **`PRAGMA foreign_keys = ON`** systématique dès l'initialisation de la base mémoire.
5. **Transparence UI :** À chaque réécriture déclenchée, le panneau de feedback affiche un encart discret : *« Aperçu local SQLite WASM : `N'...'` / `TOP` / `+` adaptés localement — votre syntaxe T-SQL reste conforme à SQL Server 2022. »*

### 4.3 Spécification du fournisseur `ExecutionProvider` `sql-tsql` (alignée avec `02-*`)

En conformité exacte avec le contrat `ExecutionProvider` défini dans `02-plan-architecture-react-tailwind.md` (§2.1 & §5.1), le fournisseur **`sql-tsql`** (`SqlExecutionProvider extends ExecutionProvider`) réutilise directement les interfaces canoniques partagées (`ExecutionProviderId`, `ExecutionRequest`, `ExecutionDiagnostic` avec `TSQL-01`..`TSQL-07`, `ExecutionResult`, `ExecutionProvider`) et définit des spécialisations type-sound (`SqlExecutionRequest extends ExecutionRequest`, `SqlExecutionResult extends ExecutionResult`) sans rétrécissement contravariant des paramètres sous `strictFunctionTypes` :

```ts
// Contrats canoniques importés de 02-plan-architecture-react-tailwind.md (§2.1 & §5.1) :
// ExecutionProviderId, ExecutionRequest, ExecutionDiagnostic, ExecutionResult, ExecutionProvider
// (Spécification de conception uniquement — aucun fichier .ts créé sur disque)

export type SqlTsqlStrategy =
  | "tsql-wasm-preview"   // Niveau 2 : sql.js >= 3.25 + transpileur typé Classe B
  | "tsql-mssql-docker"   // Niveau 3 : SQL Server 2022 Docker API autoritaire
  | "tsql-offline-ast";   // Niveau 4 : validation AST + aperçu déclaratif Classe C/D

export interface SqlExecutionRequest extends ExecutionRequest {
  // Hérite de `language: "tsql" | "javascript" | "jsx" | "csharp" | "rust" | "python" | "go" | "conceptual"`
  // sans rétrécissement contravariant ; à l'exécution, `sql-tsql` accepte `"tsql" | "conceptual"`
  // et retourne `status: "error"` pour tout autre langage.
  datasetId?: "Boutique" | "WideWorldImporters" | string;
  fixtureId?: "fx-6.2" | "fx-7.7" | "fx-8.5" | "fx-8.7" | string;
  strategy?: SqlTsqlStrategy;
  metadata?: {
    xpReward?: 40 | 75 | 120;
    hintPenaltyApplied?: boolean;
  };
}

export interface SqlExecutionResult extends ExecutionResult {
  providerId: "sql-tsql";                // Sous-type covariant de ExecutionProviderId (et assignable à string)
  executionModeUsed: SqlTsqlStrategy | string;
  metadata?: {
    xpAwarded?: 0 | 32 | 40 | 60 | 75 | 96 | 120;
    explanationMd?: string;               // bloc 🧠 Explication
    sectionRefs?: string[];               // ex. ["§4.3.3"]
    unlockedBadges?: string[];            // ex. ["Spécialiste Récursif"]
  };
}

export interface SqlExecutionProvider extends ExecutionProvider {
  readonly id: "sql-tsql";
  initSession(courseId: string, datasetId?: string): Promise<void>;
  lint(request: ExecutionRequest): ExecutionDiagnostic[]; // ruleCode: "TSQL-01".."TSQL-07" | string
  execute(request: ExecutionRequest): Promise<SqlExecutionResult>; // Accepte aussi SqlExecutionRequest (sous-type de ExecutionRequest)
  resetWorkspace(datasetId?: string): Promise<void>;
  dispose(): Promise<void>;
}
```

### 4.4 Feuille de route de déploiement (Phase 1 → Phase 2) et extension multi-cours

| Jalon | Périmètre fonctionnel | Infrastructure requise | Couverture des 70 défis |
|---|---|---|---|
| **Phase 1 — Socle Statique & Aperçu Client (`Coût 0 €`)** | • Déploiement SPA ReactJS + TailwindCSS ;<br>• Niveau 1 (Classe A + Lint AST `TSQL-01..07`) ;<br>• Niveau 2 (`tsql-wasm-preview` via `sql.js >= 3.25` + transpileur typé `Boutique`) ;<br>• Niveau 4 (validation AST + résultat déclaratif + copie Annexe A pour Classe C/D) ;<br>• Intégration des **67 indices progressifs** à 3 niveaux. | Hébergement statique uniquement (CDN / GitHub Pages / Cloudflare Pages) — **0 € serveur**. | • **14/14** Classe A (100 %)<br>• **23/23** Classe B (100 % exécutables)<br>• **33/33** Classe C/D (validation statique AST + mode local Annexe A) |
| **Phase 2 — Sandbox Autoritaire SQL Server 2022 (`Production complète`)** | • Ajout de l'API BFF + pool de conteneurs `mcr.microsoft.com/mssql/server:2022-latest` ;<br>• Activation des schémas/bases éphémères `Boutique` et des **4 fixtures Classe D** (`6.2`, `7.7–7.8`, `8.5`, `8.7–8.8`) ;<br>• Provisionnement de **`WideWorldImporters` Standard** ;<br>• Extraction native **`SHOWPLAN_XML`** & **`STATISTICS IO`** ;<br>• Certification XP officielle via `tsql-mssql-docker`. | 1 nœud serveur Linux (`>= 4 Go RAM`, Docker, TLS, pare-feu egress fermé, volume `/var/opt/mssql/backup/`). | • **70/70 défis (100 %)** exécutables et certifiés authentiquement sur SQL Server 2022+ |

#### Extension naturelle aux autres cours du dépôt (`01-*` & `02-*`)
Le fournisseur **`sql-tsql`** et le conteneur SQL Server 2022 de Phase 2 sont directement réutilisables sans duplication pour :
- le cours frère **`SQL Server/`** (Famille A, 83 scripts `.sql`, bases `AdventureWorks2025`, `LBD_GestionCommerciale`, `AdventureWorksDW2025`) ;
- les scripts SQL d'extraction/staging du cours **`SSIS/`** (Famille A, 81 scripts `.sql`) ;
- les ateliers SQL du cours **`Developpeur agnostique/`** (`.sql` routé vers `sql-tsql` au sein du profil `polyglot-cli`).

---

## 5. Spécification contractuelle `M2 → M3` de l'Écran 3 — Défi SQL interactif (Figcraft)

Cette section définit le contrat visuel et fonctionnel exact de **l'Écran 3 (`ChallengeWorkspaceView`)** que le jalon **M3** doit modéliser dans `formation-tsql-gamifie.figcraft` via le serveur MCP Figcraft. Toute la terminologie française, les valeurs d'XP, les badges et les jetons graphiques doivent rester strictement identiques à `02-*` et `03-*`.

### 5.1 Structure générale et tokens visuels partagés

- **Tokens hérités de `02-plan-architecture-react-tailwind.md` (§6.1 & §6.3) :**
  - *Surface claire (Topbar, Panneau gauche, Onglets feedback) :* Fond `#F8FAFC`, Cartes `#FFFFFF`, Bordures `#E2E8F0`, Texte principal `#0F172A`, Texte secondaire / atténué `#475569` (icônes décoratives `#64748B`, fond neutre/verrouillé `#F1F5F9` avec bordure `#CBD5E1`).
  - *Surface IDE sombre (Éditeur T-SQL & console résultat SQL) :* Fond éditeur `#0F172A`, Barre outils/onglets `#1E293B`, Texte code `#F8FAFC`.
  - *Couleurs sémantiques :* Action primaire **`#1D4ED8`** (focus `#2563EB`), Badge moteur / Aperçu local **`#1D4ED8`** / `#EFF6FF` (`blue-50`, `6.2:1` AA), Succès `✅` **`#047857`** / `#ECFDF5` / `#10B981`, Indice & XP `💡` **`#B45309`** / `#FFFBEB` / `#F59E0B`, Erreur `❌` **`#BE123C`** / `#FFF1F2` / `#F43F5E`, Explication `🧠` **`#6D28D9`** / `#F5F3FF`.
  - *Typographie :* `Inter` pour l'interface et les énoncés, `JetBrains Mono` pour l'éditeur SQL, les noms de colonnes/tables et les grilles de données, `tabular-nums` sur tous les compteurs (`+120 XP`, `3 750 / 4 200 XP`, `73 lignes`, `38 ms`).
- **Grille Desktop cible (`1440 × 900` dans Figcraft) :**
  - **Barre supérieure de défi (`64 px`)** sur toute la largeur (en continuité avec le statut apprenant des Écrans 1 & 2 de `03-*` §8.1–8.2) ;
  - **Panneau gauche (`38 %`, ~`548 px`)** : Contexte (`Énoncé & Indices` | `Explorateur Boutique`) ;
  - **Panneau droit (`62 %`, ~`892 px`)** scindé verticalement en :
    - **Zone supérieure (~`45 %` hauteur, `~376 px`)** : Éditeur T-SQL + barre d'actions & lint temps réel ;
    - **Zone inférieure (~`55 %` hauteur, `~460 px`)** : Zone de Feedback Immédiat à 4 onglets.

### 5.2 Anatomie détaillée des 4 zones et wireframe de référence

```text
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│ ← Parcours | Module 4 › 4.3 CTE › Défi 4.8 — CTE récursive (hiérarchie) ⭐⭐⭐ │ 3 750/4 200 XP │
│ [🏆 +120 XP] [🎖️ Spécialiste Récursif] │ Rang 4 : Maître des Jointures & Fenêtres │ [↻ Reset]  │
│ Moteur : [● SQL Server 2022 (Docker API) ▾]  (Aperçu local : badge #1D4ED8 / #EFF6FF)           │
├─────────────────────────────────────┬───────────────────────────────────────────────────────────┤
│ [ Énoncé & Indices ] [ Boutique ]   │ 1  WITH Hierarchie AS (                                   │
│                                     │ 2      SELECT EmployeID, Nom, Prenom, ManagerID, 1 AS Niv │
│ 📝 Énoncé                           │ 3      FROM Employes WHERE ManagerID IS NULL              │
│ Affichez la hiérarchie des employés │ 4      UNION ALL                                          │
│ avec leur niveau (1 = direction),   │ 5      SELECT e.EmployeID, e.Nom, e.Prenom, e.ManagerID,  │
│ en partant de la directrice gén.    │ 6             h.Niveau + 1                                │
│                                     │ 7      FROM Employes AS e                                 │
│ Critères de validation :            │ 8      JOIN Hierarchie AS h ON e.ManagerID = h.EmployeID  │
│ • Colonnes : Niveau, Prenom, Nom    │ 9  )                                                      │
│ • Tri : ORDER BY Niveau, Nom        │ 10 SELECT Niveau, Prenom, Nom FROM Hierarchie ...         │
│ • 7 lignes attendues (niveaux 1..3) │ ⚠ Lint : aucun anti-pattern détecté                       │
│                                     │ [ ▶ Exécuter (Ctrl+Entrée) ] [ ✔ Valider & Soumettre ]    │
│ 💡 Indices progressifs (3 niveaux)  │ [ 📊 Plan d'exécution ] [ Formater ] [ Réinitialiser ]    │
│ ┌─ Indice 1/3 — Directionnel (0%) ─┐├───────────────────────────────────────────────────────────┤
│ │ CTE à 2 membres reliés par UNION ││ ✅ Défi réussi · +120 XP · 38 ms · SQL Server 2022 Docker │
│ │ ALL (ancre + récursion). §4.3.3  ││ 🎖️ Badge débloqué : Spécialiste Récursif (sans indice !)  │
│ └──────────────────────────────────┘├───────────────────────────────────────────────────────────┤
│ ▸ Indice 2/3 — Structurel (-20% XP) │ [Résultats & Diff] [Messages & Lint] [Plan] [🧠 Corrigé] │
│ ▸ Indice 3/3 — Quasi-solution       │  Niveau │ Prenom  │ Nom     │ Statut oracle               │
│                                     │  1      │ Sophie  │ Roussel │ ✅ Match exact              │
│ (Onglet 2 : Explorateur Boutique)   │  2      │ Marc    │ Faure   │ ✅ Match exact              │
│ ▸ Categories (5)                    │  2      │ Julie   │ Girard  │ ✅ Match exact              │
│ ▾ Employes (7 · self-join ManagerID)│  3      │ Nicolas │ Blanc   │ ✅ Match exact              │
│   🔑 EmployeID INT IDENTITY         │  ... (7 lignes sur 7 attendues · 0 écart)               │
│   🔗 ManagerID INT NULL → Employes  │                                                           │
│ ▸ Produits (15) · Clients (10) ...  │ 🧠 Explication : ancre + partie récursive UNION ALL → §4.3.3│
│ [📖 Annexe D] [📘 Annexe F]         │                                      [Défi suivant ⏭️]    │
└─────────────────────────────────────┴───────────────────────────────────────────────────────────┘
```

#### Détail contractuel des composants par zone

1. **Zone 1 — Barre supérieure de défi (`ChallengeTopBar`, `64 px`) :**
   - Fil d'Ariane complet : `Module 4 > 4.3 CTE > Défi 4.8 — CTE récursive (hiérarchie) ⭐⭐⭐` ;
   - Pilule XP (`+120 XP` pour `⭐⭐⭐`, ou `+96 XP` si indice utilisé en mode standard / `+120 XP` en mode bienveillant) + pilule badge ciblé (`Spécialiste Récursif`) ;
   - Indicateur continu de l'apprenant (aligné avec `03-*` §8.1–8.2 si affiché en barre supérieure) : **`3 750 / 4 200 XP • Rang 4 : Maître des Jointures & Fenêtres`** (progressant à `3 870 / 4 200 XP` dès la validation de `Défi 4.8`) ;
   - **Sélecteur & badge d'état moteur (`EngineStatusBadge`)** affichant clairement le mode actif :
     - `SQL Server 2022 (Docker API)` (pastille verte `#047857` sur `#ECFDF5`) ;
     - `Aperçu local (SQLite WASM)` (badge moteur **`#1D4ED8` sur `#EFF6FF`** en aperçu validé, avec mention *Syntaxe T-SQL adaptée* et variante ambre `#B45309` sur `#FFFBEB` pour l'avertissement de transpilation) ;
     - `Mode Hors-Ligne (Validation Statique)` (texte atténué **`#475569`** et icône `#64748B` sur fond `#F1F5F9`, conforme WCAG AA `6.9:1`, aligné avec `02-*` §6.1 / §6.3).
   - Bouton `Réinitialiser Boutique` (rappelle la réinitialisation déterministe de session).

2. **Zone 2 — Panneau gauche (`ContextAndSchemaPane`, ~`38 %` largeur) :**
   - **Onglet 1 `Énoncé & Indices` :**
     - Carte `📝 Énoncé` fidèle au texte de `09-annexes/C-exercices/`;
     - Liste à puces `Critères de validation attendus` (colonnes, tri requis, cardinalité attendue, ou mention explicite `0 ligne attendue` pour `3.4`) ;
     - Accordéon **`💡 Indice` à 3 niveaux** : `Indice 1/3 — Directionnel (sans pénalité)`, `Indice 2/3 — Structurel (-20 % XP standard / 0 % bienveillant)`, `Indice 3/3 — Quasi-solution` + lien cliquable `§4.3.3` vers la leçon.
   - **Onglet 2 `Explorateur Boutique (6 tables · 73 lignes)` :**
     - Arborescence exacte des **6 tables** : `Categories (5)`, `Produits (15)`, `Clients (10)`, `Employes (7 · self-join ManagerID)`, `Commandes (12)`, `LignesCommande (24)` ;
     - Pour chaque table dépliée : nom des colonnes, types T-SQL exacts (`INT`, `NVARCHAR(50)`, `DECIMAL(10,2)`, `DATETIME2`), badges contraintes (`PK`, `FK`, `UQ`, `CK`, `DF`, `NULL`), et bouton `Aperçu 5 lignes` ;
     - Boutons de pied vers le tiroir de référence : `Aide-mémoire (Annexe D)` et `Conventions (Annexe F)`.

3. **Zone 3 — Éditeur T-SQL (`SqlEditorPane`, ~`45 %` hauteur droite, fond `#0F172A`) :**
   - Gouttière numérotée (`JetBrains Mono`), coloration syntaxique T-SQL (`DECLARE`, `GO`, `TOP`, `OUTPUT`, `N'...'`, `OVER`), soulignement ondulé en temps réel pour les règles `TSQL-01..07` (ex. infobulle sur `= NULL` ou `SELECT *`) ;
   - Barre d'actions (`#1E293B`) : CTA primaire **`Exécuter (Ctrl+Entrée)`** (`#1D4ED8`), bouton **`Valider & Soumettre`** (certifie l'XP via l'oracle autoritaire), bouton **`Plan d'exécution`** (actif sur M7 / SQL Server 2022), `Formater`, `Réinitialiser`.

4. **Zone 4 — Zone de Feedback Immédiat (`ImmediateFeedbackPane`, ~`55 %` hauteur droite) :**
   - **Bandeau de verdict immédiat** : affiche l'état (`✅ Défi réussi (+120 XP)` / `❌ Écart détecté` / `⚠️ Avertissement lint`), la latence (`38 ms`), le moteur ayant validé (`SQL Server 2022 Docker` ou `Aperçu local SQLite WASM`), et le toast de badge débloqué le cas échéant (`🎖️ Spécialiste Récursif`) ;
   - **4 onglets de diagnostic :**
     1. **`Résultats & Diff`** : tableau comparatif `Obtenu` vs `Attendu` avec surlignage vert (`#ECFDF5` / `#047857`) des lignes conformes et rouge (`#FFF1F2` / `#BE123C`) des lignes manquantes/excédentaires, plus encart explicite pour les requêtes à `0 ligne` (`Ex. 3.4`) ;
     2. **`Messages & Lint`** : alertes statiques `TSQL-01..07`, sorties `PRINT`, erreurs SQL Server traduites (`ERROR_NUMBER()` / `ERROR_MESSAGE()`), et métriques `STATISTICS IO` (lectures logiques) ;
     3. **`Plan d'exécution`** : arbre d'opérateurs visuel simplifié (`Index Seek` vs `Table/Index Scan` + coût `%` relatif pour M7) ;
     4. **`🧠 Explication & Corrigé`** : bloc `✅ Corrigé` (débloqué après réussite ou demande explicite) + bloc `🧠 Explication` avec lien direct cliquable `§4.3.3` + bouton `Défi suivant ⏭️`.

### 5.3 États d'interaction et scénario concret pour Figcraft (`Défi 4.8`)

Pour la maquette Figcraft de l'Écran 3, l'écran principal modélisera le **`Défi 4.8 — CTE récursive (hiérarchie) ⭐⭐⭐`** dans son état **`✅ Défi réussi (+120 XP)`** (avec badge **`Spécialiste Récursif`** débloqué, moteur actif `SQL Server 2022 (Docker API)`, `Employes (7 · self-join ManagerID)` déplié dans l'onglet `Boutique` ou visible dans le sélecteur d'onglet, les 7 lignes hiérarchiques `Niveau 1..3` dans `Résultats & Diff`, et un aperçu clair de l'accordéon `💡 Indice 1/3` et du bloc `🧠 Explication` avec renvoi `§4.3.3`).

En complément de cet état principal, Figcraft peut prévoir un **état secondaire ou encart comparatif** illustrant le feedback d'erreur **`❌ Écart détecté`** (ex. sur `Ex. 3.4` avec `= NULL` intercepté par `TSQL-01` ou sur `Ex. 4.2` avec `ClientID = 10` manquant à cause d'un `INNER JOIN` au lieu d'un `LEFT JOIN`) afin de démontrer visuellement la boucle complète d'apprentissage (`❌ → 💡 → ✅ → 🧠`).
