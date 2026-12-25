---
title: "Installer SQL Server et AdventureWorks2025"
type: guide
parcours: sql-server-lbd
---

# Installer SQL Server et AdventureWorks2025

## Objectif et matériel nécessaire

À la fin de ce guide, tu possèdes une connexion **SQL Server 2025**, une interface **SSMS** et la base **OLTP `AdventureWorks2025`**, prête pour les exercices de lecture et de filtrage des chapitres 01 à 08.

> [!warning] Ne pas travailler sur une instance critique
> La restauration d'une sauvegarde est une opération d'administration. Utilise une instance personnelle, de formation, ou autorisée par ton administrateur. N'active pas d'option de remplacement d'une base existante sans avoir vérifié sa provenance et ses sauvegardes.

## Étape 1 — Distinguer les deux installations

- **SQL Server 2025** est le moteur qui hébergera la base. Une édition adaptée à l'apprentissage, telle que Developer ou Express selon ton besoin, peut convenir sous réserve des fonctionnalités et limites de l'édition.
- **SQL Server Management Studio (SSMS)** est l'interface pour se connecter et lancer des requêtes. SSMS seul ne contient pas une instance SQL Server.

Télécharge ces logiciels depuis les sites Microsoft indiqués dans [[Sources et documentation SQL Server]]. Si ton organisation te fournit déjà un serveur, utilise son nom d'instance et les identifiants autorisés. `localhost` et les noms d'instance Express ne sont **pas des valeurs universelles**.

## Étape 2 — Télécharger la bonne sauvegarde

Ouvre la [page officielle AdventureWorks](https://learn.microsoft.com/fr-fr/sql/samples/adventureworks-install-configure?view=sql-server-ver17). Dans le tableau des bases d'exemple, sélectionne **`AdventureWorks2025.bak` dans la colonne OLTP**.

Ne prends ni `AdventureWorksLT2025.bak` (allégée) ni `AdventureWorksDW2025.bak` (entrepôt de données). Leur schéma n'est pas celui utilisé par ce cours.

## Étape 3 — Restaurer dans SSMS, pas « exécuter » un .bak

1. Connecte SSMS à **ton instance de SQL Server 2025**.
2. Déplace le fichier `.bak` vers un dossier auquel le **service SQL Server** peut accéder, par exemple le dossier de sauvegarde de l'instance. Le chemin varie selon l'installation.
3. Dans **Explorateur d'objets**, clic droit sur **Bases de données** → **Restaurer la base de données…**.
4. Sélectionne **Appareil** → **…** → **Ajouter** et choisis la sauvegarde téléchargée.
5. Vérifie le **nom de la base cible** (`AdventureWorks2025`). Dans l'onglet **Fichiers**, confirme les chemins proposés pour les fichiers de données et le journal : ils doivent être valides sur ta machine.
6. Vérifie que tu ne remplaces **aucune base existante**. Lance la restauration, puis actualise le dossier Bases de données.

Si SQL Server ne voit pas le fichier, le compte de service ne peut peut-être pas accéder au dossier. Déplace le `.bak` vers un emplacement autorisé plutôt que de modifier au hasard les permissions de ton système.

**Alternative :** la page Microsoft détaille une restauration T-SQL avec `RESTORE DATABASE`, mais cette commande nécessite de connaître les chemins et parfois les noms logiques des fichiers. Elle n'est **pas** à apprendre dans ce lot.

## Étape 4 — Vérifier avec des requêtes en lecture seule

Ouvre `09 - Ressources et laboratoires/SQL/01 - Diagnostic AdventureWorks2025.sql` dans SSMS, ou exécute directement :

```sql
USE [AdventureWorks2025];
SELECT DB_NAME() AS BaseActive;
SELECT ProductID, Name
FROM Production.Product;
SELECT BusinessEntityID, FirstName
FROM Person.Person;
```

**Résultats attendus :**

- Une ligne contenant `AdventureWorks2025` dans la colonne `BaseActive` ;
- Une grille de **deux colonnes** nommées `ProductID` et `Name`, avec des produits ;
- Une autre grille de **deux colonnes** nommées `BusinessEntityID` et `FirstName`, avec des personnes.

Le nombre et l'ordre des lignes de ces grilles **ne sont pas supposés connus**. Le tri n'est pas encore étudié.

## Étape 5 — Résoudre les erreurs usuelles

| Difficulté | Piste |
|---|---|
| Connexion impossible | Vérifier le serveur, l'instance, le service et l'authentification autorisée |
| Accès refusé à la sauvegarde | Donner au service SQL Server un chemin autorisé ; demander de l'aide à l'administrateur |
| Échec pour fichiers `.mdf` / `.ldf` | Vérifier l'onglet Fichiers et les chemins de restauration sur cette instance |
| `Database 'AdventureWorks2025' does not exist` | La restauration n'est pas faite sur l'instance connectée ou n'a pas abouti |
| `Invalid object name 'Production.Product'` | Mauvaise base active, version LT/DW téléchargée ou restauration incorrecte |
| `The SELECT permission was denied` | Compte de connexion sans lecture ; demander un accès adapté |

**Après la vérification :** [[Chapitre 01 - Découvrir SQL Server et installer AdventureWorks2025|Chapitre 01]] · [[00 - Sommaire des fondamentaux|Sommaire]]
