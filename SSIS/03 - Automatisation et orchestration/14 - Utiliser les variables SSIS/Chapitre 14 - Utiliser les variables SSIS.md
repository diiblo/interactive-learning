---
title: "Chapitre 14 - Utiliser les variables SSIS"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-14]
---

# Chapitre 14 — Utiliser les variables SSIS

> **Situation professionnelle.** Un package sait charger des taux, mais l'équipe veut réutiliser le même traitement pour plusieurs lots et savoir combien de lignes l'ont traversé. On ne doit plus saisir le numéro de lot dans dix composants.

## Résultat à produire

Créer `CH14_VariablesEtCompteurs.dtsx` utilisant `User::LotId` (String) et `User::NbLignes` (Int32). Charger **7 lignes** issues des tables valides de CH09 dans `dbo.TauxChargementVariable` sous `CH14_BASE`, puis enregistrer **7** dans `dbo.BilanExecutionLot`.

## 1. Variable ≠ paramètre (10 min)

Une **variable** contient un état ou une valeur modifiable **durant l'exécution**. Elle vit à la portée du package ou d'un conteneur. Un **paramètre** est une valeur d'entrée fournie à l'exécution : sujet du chapitre 15.

| Nom | Type SSIS | Portée | Valeur initiale | Utilité |
|---|---|---|---|---|
| `User::LotId` | String | Package | `CH14_BASE` | marque chaque taux |
| `User::NbLignes` | Int32 | Package | `0` | comptage Row Count |
| `User::DossierEntree` | String | Package | `C:\SSIS-Lab` | répertoire local d'essai |
| `User::NomFichier` | String | Package | `taux_valides_13_15.csv` | nom choisi |
| `User::CheminComplet` | String | Package | calculée | expression sur deux variables |

**Portée.** Crée les variables quand **le fond du package** est sélectionné, pas une tâche. Une variable créée à l'intérieur d'un Data Flow peut ne pas être visible dans la tâche de bilan située après.

## 2. Construire le chargement (20 min)

Exécute `00_creer_tables_13_15.sql`, vérifie `TauxValidesWeb=3` et `TauxValidesAutres=4`. Dans Control Flow :

```text
[Execute SQL Task - Réinitialiser CH14_BASE]
                 --Success-->
[Data Flow Task - Charger taux valides]
                 --Success-->
[Execute SQL Task - Écrire le bilan]
```

**Purge initiale** dans un Execute SQL Task OLE DB, avec `?` mappé à `User::LotId` au **Parameter Name = 0** :

```sql
DECLARE @LotId NVARCHAR(50) = ?;
DELETE FROM dbo.BilanExecutionLot WHERE LotId=@LotId;
DELETE FROM dbo.TauxChargementVariable WHERE LotId=@LotId;
```

**Source du Data Flow** :

```sql
SELECT Ligne,CodeDeviseNet,DateTaux,TauxMoyen,TauxCloture,CanalNet
FROM dbo.TauxValidesWeb
UNION ALL
SELECT Ligne,CodeDeviseNet,DateTaux,TauxMoyen,TauxCloture,CanalNet
FROM dbo.TauxValidesAutres;
```

Puis **Derived Column** : ajouter `LotId` avec `@[User::LotId]` ; ajouter **Row Count** (choisir `User::NbLignes`), et enfin **OLE DB Destination** `dbo.TauxChargementVariable`. Mapper les six colonnes de la source + le lot. `DateChargement` est automatiquement renseignée.

**Attention :** Row Count compte les lignes qui passent **à son emplacement**, pas forcément celles validées par la destination. Pour ne pas journaliser un chargement échoué, la tâche de bilan ne doit s'exécuter **que si le Data Flow a réussi** ; confirmer ensuite le compte SQL.

## 3. Écrire un bilan via variables (10 min)

Dans l'Execute SQL Task final, mets ce SQL :

```sql
INSERT INTO dbo.BilanExecutionLot (LotId,Chapitre,NbChargees)
VALUES (?,14,?);
```

Avec connexion **OLE DB**, les marqueurs `?` se mappent **par position** :

| Parameter Name | Variable Name | Direction | Data Type |
|---:|---|---|---|
| `0` | `User::LotId` | Input | `VARCHAR` |
| `1` | `User::NbLignes` | Input | `LONG` |

Configure les tailles selon les types et ton pilote. `ResultSet = None` : ce SQL n'envoie pas de lignes de résultat. Le bilan doit venir **après** le Data Flow.

## 4. Construire une expression réutilisable (10 min)

Dans la fenêtre **Variables**, sélectionne `User::CheminComplet`, active `EvaluateAsExpression=True`, puis utilise :

```text
@[User::DossierEntree] + "\\" + @[User::NomFichier]
```

Ce chemin sert au chapitre 15 pour piloter un **Flat File Connection Manager**. Il ne suffit pas de définir la variable : il faudra **lier la propriété ConnectionString** à une expression. Vérifie le résultat évalué sur Windows, et garde `DossierEntree` sans barre finale.

## 5. Contrôles et relance (10 min)

```sql
USE SSIS_Lab;
SELECT COUNT(*) AS NbSql FROM dbo.TauxChargementVariable WHERE LotId=N'CH14_BASE';
SELECT LotId,NbChargees FROM dbo.BilanExecutionLot WHERE LotId=N'CH14_BASE';
```

Attendu : **7 et 7**. Rejoue sans modifier le lot : **toujours 7** grâce à la purge ciblée. Un Row Count à 7 ne prouve pas à lui seul l'absence de doublons ; la clé `(LotId,Ligne)` et le contrôle SQL confirment le résultat.

## 6. À retenir

- `User::` = espace de noms des variables utilisateurs ; **type, portée et valeur initiale** comptent.
- Les expressions calculent une propriété à partir de variables ; elles ne remplacent pas la configuration d'un composant.
- Une variable de décompte doit être lue **après** que les lignes sont passées dans la transformation.
- L'Execute SQL Task est l'outil d'écriture de bilan ; le Script Task viendra plus tard, pas nécessaire ici.

## Ateliers

[[Atelier 14-01 - Créer les variables du lot]] · [[Atelier 14-02 - Respecter la portée]] · [[Atelier 14-03 - Construire la source réutilisable]] · [[Atelier 14-04 - Compter avec Row Count]] · [[Atelier 14-05 - Écrire le bilan de chargement]] · [[Atelier 14-06 - Rejouer sans doublons]]

[[Chapitre 13 - Gérer les données rejetées|← Précédent]] · [[Chapitre 13 - Gérer les données rejetées|Index]] · [[Chapitre 15 - Paramétrer les projets et les packages|Suivant →]]
