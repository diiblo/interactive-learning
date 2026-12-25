---
title: "Chapitre 27 — Comprendre et tester les triggers DML"
type: chapitre
parcours: sql-server-lbd
partie: 4
ordre: 27
obligatoire: true
tags: [sql-server, t-sql, programmation, triggers]
---

# Chapitre 27 — Comprendre et tester les triggers DML

> [!info] Navigation
> [[Chapitre 26 - Gérer les erreurs et fiabiliser les transactions|← Chapitre 26]] · [[00 - Sommaire de la programmation T-SQL|Sommaire partie 4]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 28 - Construire du SQL dynamique sécurisé|Chapitre suivant →]]

**Mission métier :** le responsable d'exploitation veut savoir quand un stock ou un statut de commande a changé. Nous allons construire un journal automatique, puis démontrer qu'il respecte les mises à jour de plusieurs lignes et les annulations.

**Prérequis :** chapitres 17 (contraintes), 19 (UPDATE), 21/26 (transactions), 09 (jointures). `inserted` et `deleted` seront introduits ici avant les ateliers.

**Objectifs :** distinguer trigger et procédure, utiliser `AFTER UPDATE`, `inserted`/`deleted`, gérer les traitements multi-lignes et tester les effets transactionnels.

## 1. L'événement à surveiller : une opération DML

Dans une application, une commande peut changer de statut, un stock être mis à jour, une facture être corrigée. Un **trigger DML** est un objet SQL Server exécuté automatiquement lorsqu'une instruction `INSERT`, `UPDATE` ou `DELETE` touche une table. Contrairement à une procédure, il n'est **pas appelé par `EXEC`** dans le code courant : c'est l'opération sur la table qui le déclenche.

Les triggers peuvent être utiles pour **enregistrer un audit métier**. Ils sont aussi délicats : une action indirecte peut être invisible pour l'auteur de la requête, provoquer des erreurs ou ralentir les écritures. Il faut donc les utiliser avec parcimonie. Une règle simple comme « quantité strictement positive » appartient d'abord à une **contrainte CHECK** (chapitre 17), pas à un trigger.

> [!warning] Isolation obligatoire
> Les scripts **61 à 63** créent uniquement des tables et triggers préfixés `Ex27_` / `trg_LBD_Ex27_` dans `LBD_GestionCommerciale`. Aucun trigger n'est installé sur les vraies tables `dbo.Commande` et `dbo.Produit` utilisées dans les jalons précédents. En cas de doute, teste dans une nouvelle base de laboratoire.

## 2. inserted et deleted : deux jeux de lignes logiques

Lorsqu'une instruction DML déclenche un trigger, SQL Server rend disponibles deux tables logiques :

| Opération | `inserted` | `deleted` |
|---|---|---|
| `INSERT` | Nouvelles lignes | Vide |
| `DELETE` | Vide | Anciennes lignes |
| `UPDATE` | Valeurs **après** changement | Valeurs **avant** changement |

Ce ne sont **pas** des tables permanentes que tu peux interroger plus tard depuis SSMS. Elles existent dans le contexte du trigger et contiennent **potentiellement plusieurs lignes** pour une seule instruction. Il serait faux de supposer qu'il n'y a qu'un seul `inserted.Stock` à récupérer dans une variable.

## 3. Créer un journal de stock en lecture comparative

Le script 61 prépare `dbo.Ex27_Stock` et `dbo.Ex27_StockJournal`. Le script 62 installe ce trigger :

```sql
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER TRIGGER dbo.trg_LBD_Ex27_Stock_Audit
ON dbo.Ex27_Stock
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO dbo.Ex27_StockJournal
        (Reference, AncienStock, NouveauStock)
    SELECT i.Reference, d.Stock, i.Stock
    FROM inserted AS i
    INNER JOIN deleted AS d ON d.Reference = i.Reference
    WHERE i.Stock <> d.Stock;
END;
GO
```

Un `UPDATE` sur trois produits peut entraîner **un seul déclenchement** dont `inserted` et `deleted` contiennent trois lignes. Le `INSERT INTO ... SELECT` du trigger doit traiter **tout cet ensemble**, pas seulement la première ligne. Le `WHERE i.Stock <> d.Stock` écarte les instructions qui réassignent le même stock.

La table `Ex27_StockJournal` conserve le journal ; elle ne contient pas de données de commandes réelles. Son identité de ligne de journal n'a pas à correspondre aux identifiants des produits métier.

## 4. Le trigger participe à la transaction d'origine

```sql
BEGIN TRANSACTION;
UPDATE dbo.Ex27_Stock SET Stock = Stock + 2
WHERE Reference IN (N'EX27-A', N'EX27-B');
SELECT * FROM dbo.Ex27_StockJournal ORDER BY JournalID;
ROLLBACK TRANSACTION;
```

L'audit écrit par le trigger fait partie de **la même transaction que l'UPDATE déclencheur**. Après `ROLLBACK`, la hausse des stocks **et** les nouvelles lignes du journal doivent avoir disparu. C'est le test essentiel pour éviter un système d'audit qui annoncerait des modifications finalement annulées.

> [!important] Démonstration, pas exploitation de production
> La lecture du journal *à l'intérieur* de la transaction montre les lignes ajoutées ; la lecture *après* l'annulation permet d'établir que le journal est revenu à son état initial. Les valeurs d'une colonne `IDENTITY` peuvent comporter des trous malgré un `ROLLBACK` : cela n'est pas une erreur de transaction.

## 5. AFTER, INSTEAD OF et granularité

`AFTER INSERT/UPDATE/DELETE` lance la logique après l'exécution de l'instruction DML correspondante, dans son contexte transactionnel. `INSTEAD OF` remplace l'opération initiale par un traitement que le trigger doit prendre en charge. Cette seconde forme existe notamment pour certains scénarios de vues, mais elle rend les effets plus difficiles à comprendre ; nous ne la mettrons pas en œuvre ici.

**SQL Server n'offre pas de déclencheur DML `FOR EACH ROW`** comme certains autres SGBDR. Le modèle opérationnel est **par instruction** : c'est la principale raison de construire les triggers autour de `INSERT ... SELECT` et de jointures sur `inserted` / `deleted`.

## 6. Exemple métier : conserver l'historique des statuts

Le jalon 19 utilisera la table `dbo.Ex27_CommandeStatut` contenant deux commandes **fictives** et le journal `dbo.Ex27_StatutJournal`. Le trigger `AFTER UPDATE` comparera ancien et nouveau statut. Un simple `UPDATE` qui conserve la même valeur ne devra **pas** produire d'entrée supplémentaire. Une instruction mettant à jour deux commandes en une fois devra pouvoir écrire deux lignes d'audit.

Ce journal ne remplace pas à lui seul un audit légal ou inviolable : l'utilisateur disposant de droits élevés sur la base pourrait le modifier ; la rétention, les permissions, la traçabilité de l'identité et la gouvernance sont d'autres sujets. Une application peut également préférer une table d'événements explicitement écrite par ses procédures métier.

## 7. Tester un trigger comme du code applicatif

Prépare quatre scénarios : (1) une ligne modifiée ; (2) plusieurs lignes modifiées ; (3) `UPDATE` sans changement réel de valeur ; (4) modification annulée. Pour chaque scénario, vérifie **les lignes métier et le journal**. Dans nos scripts, les tests sont placés sous `BEGIN TRANSACTION ... ROLLBACK` pour ne pas polluer les états des étapes suivantes.

Les triggers peuvent s'enchaîner ou se déclencher récursivement selon les paramètres et la conception. Évite les écritures dans la même table à l'intérieur du trigger sans besoin clair ; surveille les récursions et garde le code court. Leur présence doit être documentée pour les développeurs qui écrivent sur la table.

**Source technique :** [Créer des triggers DML capables de traiter plusieurs lignes — Microsoft Learn](https://learn.microsoft.com/fr-fr/sql/relational-databases/triggers/create-dml-triggers-to-handle-multiple-rows-of-data?view=sql-server-ver17).

## Ateliers d’application

### Atelier 1 — Voir les tables d’essai

> [!question]- Atelier 1 — Voir les tables d’essai
> Après avoir lancé le script 61, lis les stocks sans les modifier et trie les références.

**Résultat attendu :** Deux références EX27-A et EX27-B dans la base préparée.

> [!tip]- Indice pour l'atelier 1
> La table Ex27_Stock est distincte de dbo.Produit.

> [!success]- Corrigé expliqué — Atelier 1
> ```sql
> SELECT Reference, Stock
> FROM dbo.Ex27_Stock
> ORDER BY Reference;
> ```
>
> **Pourquoi :** Le préfixe Ex27 garantit que les tests de triggers ne touchent pas le catalogue utilisé depuis le chapitre 17.

### Atelier 2 — Inspecter la définition du trigger

> [!question]- Atelier 2 — Inspecter la définition du trigger
> Demande à SQL Server si le trigger d’audit installé par le script 62 existe et à quelle table il est lié.

**Résultat attendu :** Une ligne associée à Ex27_Stock et is_disabled = 0.

> [!tip]- Indice pour l'atelier 2
> Le trigger doit être installé avant le diagnostic.

> [!success]- Corrigé expliqué — Atelier 2
> ```sql
> SELECT tr.name AS NomTrigger, t.name AS TableCible, tr.is_disabled
> FROM sys.triggers AS tr
> JOIN sys.tables AS t ON t.object_id = tr.parent_id
> WHERE tr.name = N'trg_LBD_Ex27_Stock_Audit';
> ```
>
> **Pourquoi :** Les métadonnées sont la façon sûre de vérifier la présence d’un objet persistant.

### Atelier 3 — Tester une modification simple et son annulation

> [!question]- Atelier 3 — Tester une modification simple et son annulation
> Augmente de 1 le stock A dans une transaction, lis le journal puis annule.

**Résultat attendu :** Une entrée apparaît pendant l’essai ; aucune nouvelle entrée ne persiste.

> [!tip]- Indice pour l'atelier 3
> Le trigger fonctionne dans la transaction du UPDATE.

> [!success]- Corrigé expliqué — Atelier 3
> ```sql
> BEGIN TRANSACTION;
> UPDATE dbo.Ex27_Stock SET Stock = Stock + 1 WHERE Reference = N'EX27-A';
> SELECT Reference, AncienStock, NouveauStock FROM dbo.Ex27_StockJournal WHERE Reference = N'EX27-A';
> ROLLBACK TRANSACTION;
> ```
>
> **Pourquoi :** Le journal observe la modification à l’intérieur de la transaction, mais elle ne subsiste pas après ROLLBACK.

### Atelier 4 — Traiter deux lignes dans un UPDATE

> [!question]- Atelier 4 — Traiter deux lignes dans un UPDATE
> Modifie A et B avec un seul UPDATE, compare les entrées du journal ajoutées puis annule.

**Résultat attendu :** Sur laboratoire initial et journal vide, deux nouvelles entrées pendant la transaction.

> [!tip]- Indice pour l'atelier 4
> Un trigger SQL Server se déclenche par instruction et reçoit un ensemble.

> [!success]- Corrigé expliqué — Atelier 4
> ```sql
> BEGIN TRANSACTION;
> UPDATE dbo.Ex27_Stock SET Stock = Stock + 2
> WHERE Reference IN (N'EX27-A', N'EX27-B');
> SELECT Reference, AncienStock, NouveauStock
> FROM dbo.Ex27_StockJournal
> ORDER BY Reference;
> ROLLBACK TRANSACTION;
> ```
>
> **Pourquoi :** Le SELECT dans le trigger joint inserted et deleted, donc traite les deux références sans hypothèse de ligne unique.

### Atelier 5 — Écarter les faux changements

> [!question]- Atelier 5 — Écarter les faux changements
> Exécute un UPDATE qui réattribue le stock existant à la référence A ; constate que le trigger n’ajoute pas de journal.

**Résultat attendu :** Zéro nouvelle entrée sur base de test initiale.

> [!tip]- Indice pour l'atelier 5
> `WHERE i.Stock <> d.Stock` est différent de « l’UPDATE s’est déclenché ».

> [!success]- Corrigé expliqué — Atelier 5
> ```sql
> BEGIN TRANSACTION;
> UPDATE dbo.Ex27_Stock SET Stock = Stock WHERE Reference = N'EX27-A';
> SELECT COUNT(*) AS Entrees
> FROM dbo.Ex27_StockJournal WHERE Reference = N'EX27-A';
> ROLLBACK TRANSACTION;
> ```
>
> **Pourquoi :** Le trigger peut s’exécuter, mais son INSERT SELECT ne retient aucune ligne lorsque l’ancienne et la nouvelle valeur sont identiques.

### Atelier 6 — Vérifier le rollback du journal

> [!question]- Atelier 6 — Vérifier le rollback du journal
> Lis le journal après le ROLLBACK des exercices précédents et explique la différence avec les trous éventuels d’identité.

**Résultat attendu :** Zéro entrée dans un laboratoire vierge sans essais validés.

> [!tip]- Indice pour l'atelier 6
> La suppression transactionnelle concerne les lignes, pas nécessairement la séquence IDENTITY.

> [!success]- Corrigé expliqué — Atelier 6
> ```sql
> SELECT COUNT(*) AS JournalPersistant
> FROM dbo.Ex27_StockJournal;
> ```
>
> **Pourquoi :** Le journal appartient à la transaction d’origine et ne doit pas conserver les événements annulés.

### Atelier 7 — Comparer inserted et deleted

> [!question]- Atelier 7 — Comparer inserted et deleted
> Écris une requête de lecture montrant les valeurs courantes des deux stocks ; décris oralement quelles valeurs seraient dans inserted et deleted si on ajoutait 3 à chaque stock.

**Résultat attendu :** Aucune modification ni interrogation illégale des pseudo-tables hors trigger.

> [!tip]- Indice pour l'atelier 7
> Les tables logiques ne sont accessibles que DANS le trigger.

> [!success]- Corrigé expliqué — Atelier 7
> ```sql
> SELECT Reference, Stock AS ValeurAvant
> FROM dbo.Ex27_Stock
> WHERE Reference IN (N'EX27-A', N'EX27-B')
> ORDER BY Reference;
> ```
>
> **Pourquoi :** Avant : stock courant. Dans un déclenchement UPDATE +3 : deleted contient les anciennes valeurs, inserted les anciennes +3.

### Atelier 8 — Distinguer CHECK et trigger

> [!question]- Atelier 8 — Distinguer CHECK et trigger
> Dans la table Ex27_Stock, vérifie la présence de la contrainte CHECK puis explique son rôle comparé à l’audit.

**Résultat attendu :** Une contrainte CK_Ex27_Stock_NonNegatif vérifiée.

> [!tip]- Indice pour l'atelier 8
> Les contraintes garantissent les règles simples, le trigger suit l’historique.

> [!success]- Corrigé expliqué — Atelier 8
> ```sql
> SELECT name, definition
> FROM sys.check_constraints
> WHERE parent_object_id = OBJECT_ID(N'dbo.Ex27_Stock');
> ```
>
> **Pourquoi :** Le CHECK interdit le stock négatif ; le trigger journalise les transitions valides. Ces responsabilités ne sont pas interchangeables.

## Fil rouge et synthèse

Continue avec [[Étape 19 - Journaliser les transitions de statut|le jalon 19]] : un audit de statuts sur **deux commandes simulées `Ex27_`**, sans ajouter de trigger caché aux vraies commandes de référence. Le script **63** fournit son installation et sa recette.

Avant de poursuivre, explique pourquoi une instruction `UPDATE` sur plusieurs lignes doit entraîner un audit de plusieurs lignes. Le [[Chapitre 28 - Construire du SQL dynamique sécurisé|chapitre 28]] est consacré à une autre responsabilité : construire des requêtes paramétrables sans injection SQL.

- [ ] **Chapitre 27 validé** : leçons comprises, ateliers exécutés dans le laboratoire et cas limites vérifiés. #suivi-sql-server-lbd

[[00 - Sommaire de la programmation T-SQL|Sommaire de partie]] · [[01 - Tableau de bord|Progression]]
