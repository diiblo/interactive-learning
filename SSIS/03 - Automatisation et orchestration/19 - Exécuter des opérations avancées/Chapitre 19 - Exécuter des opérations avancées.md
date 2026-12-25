---
title: "Chapitre 19 - Exécuter des opérations avancées"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-19]
---

# Chapitre 19 — Exécuter des opérations avancées

**Partie III — Automatisation et orchestration** · **Durée indicative :** 2 h + 6 ateliers · **Prérequis :** [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]] et [[Chapitre 18 - Organiser les traitements avec des conteneurs]].

## Situation professionnelle

Le parcours des trois CSV fonctionne, mais un administrateur veut un **contrôle préalable**, une **copie d'archive** et une **preuve SQL** pour chaque fichier. Les tâches natives SSIS restent prioritaires ; le **Script Task** est utile lorsqu'aucune tâche native n'exprime simplement le besoin. Ici on utilise C# **dans le Control Flow**, et non le Script Component qui transforme des lignes dans un Data Flow.

**Livrable :** `CH19_OperationsAvancees.dtsx`, construit à partir de CH18. Il doit charger **7 + 8 + 6 = 21 lignes** et copier **3 fichiers** dans un dossier d'archive distinct **sans effacer les originaux**.

## 1. Préparer un laboratoire isolé (15 min)

Dans SSMS, exécute `07 - Ressources/19-21 - Automatisation et déploiement/SQL/00_preparer_19_21.sql` sur **l'instance de test**. Le script nécessite la base `SSIS_Lab`, crée `dbo.TauxProjet03`, `dbo.JournalProjet03` et `dbo.EvenementsSSIS20`, sans détruire les tables des chapitres antérieurs.

Sur Windows, crée :

```text
C:\SSIS-Lab\19-21\Entree\
C:\SSIS-Lab\19-21\Archive\
C:\SSIS-Lab\19-21\Tests\
```

Place **uniquement** `taux_lot_A.csv`, `taux_lot_B.csv` et `taux_lot_C.csv` dans `Entree`. Dans la boucle Foreach File Enumerator, filtre `taux_lot_*.csv`, coche le nom de fichier **entièrement qualifié**, puis mappe l'index 0 sur `User::FichierCourant` (`String`). Les chemins d'archive sont hors du dossier d'entrée et ne doivent pas être sous `Entree`.

## 2. Variables et paramètres (15 min)

| Nom | Type | Portée | Rôle |
|---|---|---|---|
| `User::FichierCourant` | String | Package | Chemin absolu fourni par Foreach |
| `User::DossierEntree` | String | Package | Dossier source attendu |
| `User::DossierArchive` | String | Package | Dossier de copie |
| `User::NbChargees` | Int32 | Package | Remis à zéro à chaque fichier |
| `User::ExecutionId` | String | Package | Identifiant d'un lancement (GUID) |

Les valeurs du dossier peuvent ensuite être reliées aux **paramètres de projet**, comme au chapitre 15, mais le code C# lit des **variables SSIS**. Évite les chemins écrits directement dans le script.

## 3. Générer un identifiant d'exécution (10 min)

Avant le conteneur Foreach, ajoute `SCR_InitialiserExecution`, de type **Script Task** en C#. Dans l'éditeur Script, ajoute `User::ExecutionId` à `ReadWriteVariables`. Dans la méthode `Main()` du template VSTA :

```csharp
Dts.Variables["User::ExecutionId"].Value = Guid.NewGuid().ToString("D");
Dts.TaskResult = (int)ScriptResults.Success;
```

Garde les `using` et la classe `ScriptMain` générés par VSTA. Un nouveau lancement doit afficher un nouvel ID ; ne génère surtout pas l'ID **à chaque itération** du Foreach.

## 4. Contrôler le fichier avant l'import (20 min)

Dans le Foreach, place `SCR_ControleFichier` **avant** la purge et le Data Flow. Dans le Script Task, mets `User::FichierCourant,User::DossierEntree` en **ReadOnlyVariables**. Insère le code de `07 - Ressources/19-21 - Automatisation et déploiement/CSharp/ScriptTask_ControleFichier.cs` dans la méthode `Main()` (et ajoute les directives `using` indiquées).

La vérification doit rejeter : chemin vide, fichier inexistant, extension non CSV, fichier hors du répertoire prévu et fichier de **0 octet**. Un CSV **avec seulement son en-tête** ne fait pas 0 octet : le contrôle de `NbChargees=0` interviendra **après** le Data Flow.

> Un contrôle préalable ne rend pas l'opération atomique : le fichier peut être modifié après validation. En production il faut encadrer le dépôt des fichiers ; ici le dossier d'exercice est stable.

## 5. Organiser l'import et l'archivage (25 min)

```text
SCR_InitialiserExecution
    └─ Foreach taux_lot_*.csv
        SCR_ControleFichier
          --Success--> SQL_PurgerFichier
          --Success--> SQL_ResetCompteur (ou Expression Task)
          --Success--> DFT_Importer
          --Success--> SQL_VerifierNombre
          --Success--> SCR_CopierArchive
          --Success--> SQL_JournalSucces
```

- `SQL_PurgerFichier` : suppression **ciblée** par `FichierSource` dans `dbo.TauxProjet03` ; pas de `TRUNCATE` global.
- `DFT_Importer` : Flat File Source → Data Conversion → Row Count → OLE DB Destination (`dbo.TauxProjet03`) ; `ConnectionString` de la source = `@[User::FichierCourant]`.
- `SQL_VerifierNombre` : comparer `User::NbChargees` au résultat SQL **et exiger un nombre positif**. Le SQL est dans `01_extraits_taches_19_21.sql`.
- `SCR_CopierArchive` : lire `User::FichierCourant` et `User::DossierArchive`, puis reprendre `ScriptTask_ArchivageCopie.cs`. Le script crée une copie ; **aucune suppression source**. Si l'archive du même nom existe avec un contenu différent, il **échoue sans écraser**.
- `SQL_JournalSucces` : inscrire `ExecutionId`, `FichierSource`, `SUCCES` et `NbChargees`, **après** copie et contrôle.

Les Data Conversions suivent le chapitre 15 : `Ligne→DT_I4`, `DateTaux→DT_DBDATE`, décimaux `DT_NUMERIC(12,4)` et codes Unicode `DT_WSTR`. Définis la taille des colonnes de destination dans `00_preparer_19_21.sql` et mappe toutes les colonnes utiles, sans mapper `ChargeLe`.

**Attention à l'échec :** un chemin `Failure` journalisant un incident ne garantit pas la poursuite du Foreach. Observe le résultat réel et ne force pas artificiellement `Success`. Le chapitre 20 traite les événements d'erreur.

## 6. Mesurer le résultat (15 min)

Après un lancement **réel** du package, exécute `02_controles_projet03.sql`. Attendu : `A=7`, `B=8`, `C=6`, total `21`, trois copies et trois journaux `SUCCES` partageant **le même ExecutionId**. Relance : les lignes de la table cible restent **21** grâce à la purge par fichier ; l'ID et les journaux d'exécution changent. Les fichiers source restent présents.

**Ne simule pas les preuves SQL** : le script de préparation crée seulement la structure, pas les lignes. Si le package n'a pas été lancé, les contrôles doivent échouer.

## 7. Limites et bonnes pratiques

- La copie d'archive après insertion n'est pas une transaction distribuée avec SQL Server : si la copie échoue, **des données peuvent déjà être chargées**. Le succès final ne doit alors **pas** être journalisé. Une reprise ciblée peut être nécessaire.
- En cas d'archive déjà présente **identique**, la copie n'est pas dupliquée ; en cas de contenu différent, le script échoue. Ne modifie jamais silencieusement une archive existante.
- `Script Task` manipule un fichier entier / une tâche, pas chaque ligne du flux. Pour une transformation ligne par ligne, choisir les composants Data Flow appropriés.
- Le `Projet 03` ci-dessous consolide **vraiment** les chapitres 14 à 19 ; il ne remplace pas les six ateliers du présent chapitre.

**Ateliers :** [[Atelier 19-01 - Sécuriser les dossiers]] · [[Atelier 19-02 - Générer un ExecutionId]] · [[Atelier 19-03 - Valider le fichier avec Script Task]] · [[Atelier 19-04 - Contrôler la copie archive]] · [[Atelier 19-05 - Ordonner les tâches sans faux succès]] · [[Atelier 19-06 - Rejouer et auditer le chargement]].

**Après ce cours :** [[Projet 03 - Import automatisé multi-fichiers]] · [[Chapitre 20 - Surveiller les événements et les erreurs]] · [[Chapitre 19 - Exécuter des opérations avancées]].
