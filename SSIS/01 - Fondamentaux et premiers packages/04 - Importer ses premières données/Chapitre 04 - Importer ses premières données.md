# Chapitre 04 — Importer ses premières données

> **Situation :** l'équipe reçoit chaque matin un fichier de taux de change. Il faut déposer son contenu dans SQL Server pour qu'une application puisse le consulter. À la fin, un fichier de 8 lignes sera réellement visible dans une table de laboratoire.

## Objectif observable

Construire un package `CH04_ImporterTaux.dtsx` avec un **Data Flow Task** utilisant une **Flat File Source** et une **OLE DB Destination**, l'exécuter et vérifier les 8 lignes avec une requête SQL.

**Pré-requis :** savoir ouvrir un projet SSIS (chapitre 03) ; disposer d'une instance SQL Server, d'une connexion Visual Studio et d'un outil SQL (SSMS, par exemple). Tous les chemins et noms de serveurs sont à adapter.

## 1. Comprendre avant de cliquer

Un ETL fait **extraire → transformer → charger**. Ici, l'extraction lit le CSV, la transformation se limite à l'interprétation de ses colonnes, et le chargement insère les lignes dans SQL Server. Un package SSIS comporte un **Control Flow** (coordination des tâches) et, à l'intérieur d'un **Data Flow Task**, un **Data Flow** (circulation des lignes). Ne confonds pas la flèche entre les tâches du Control Flow et le chemin de données entre les composants du Data Flow.

```text
Control Flow
  [Data Flow Task : Importer les taux]
         |
         v
Data Flow (à l'intérieur)
  [Flat File Source] ---> [OLE DB Destination]
    taux_change_tp.csv     SSIS_Lab.dbo.TauxChangeBruts
```

On ne charge **pas** encore directement `FactCurrencyRate` dans AdventureWorks : ce chapitre n'enseigne ni `Lookup` ni clé de dimension. Une table de **staging** (réception temporaire) nous permet de commencer sans dépendre de transformations avancées.

## 2. Préparer le jeu de données (10 min)

Ouvre `07 - Ressources/04-06 - Premiers flux et exécution/CSV/taux_change_tp.csv` : il contient une ligne d'en-tête et 8 lignes de données, séparées par des virgules. Les quatre champs sont `AverageRate`, `CurrencyID`, `CurrencyDate` et `EndOfDayRate`. Les valeurs utilisent un point décimal et la date au format ISO `AAAA-MM-JJ`.

1. Dans SSMS, ouvre `07 - Ressources/04-06 - Premiers flux et exécution/SQL/00_preparation.sql`, examine-le puis exécute-le sur une instance de **formation**.
2. Vérifie la présence de la base `SSIS_Lab` et de la table `dbo.TauxChangeBruts`.
3. Dans Visual Studio, ouvre ton projet SSIS du chapitre 03 ; ajoute un package appelé `CH04_ImporterTaux.dtsx`.
4. Copie le CSV dans un chemin simple, par exemple `C:\SSIS-Lab\taux_change_tp.csv` ; **ne pointe pas vers le fichier dans le ZIP**.

### Pourquoi les colonnes sont-elles en texte ?

Pour un premier transfert, la table de réception conserve les quatre champs en `VARCHAR`, même la date et les taux. Cela permet de distinguer un souci de **lecture du fichier** d'un souci de **conversion métier**. Les conversions explicites viendront ensuite. On pourra déjà vérifier les données par `TRY_CONVERT` en SQL.

## 3. Construire le flux de données (20 min)

1. Dans l'onglet **Control Flow**, glisse **Data Flow Task** et renomme-le `DFT_ImporterTaux`.
2. Ouvre son onglet **Data Flow** (double-clic). Place une **Flat File Source**.
3. Dans son gestionnaire de connexion, crée `CM_CSV_Taux` : fichier local, format **Delimited**, première ligne = noms de colonnes, séparateur de colonnes **virgule**, séparateur de lignes adapté au fichier affiché dans l'aperçu, identificateur de texte `None` (notre fichier n'a pas de champs guillemetés). Pour ce fichier ASCII compatible UTF-8, code page **65001** si disponible ; ne pas cocher *Unicode* (cette case attend du texte Unicode UTF-16).
4. Onglet **Columns** : l'aperçu doit afficher **4 colonnes distinctes**. S'il n'y en a qu'une, corrige le délimiteur. Onglet **Advanced** : garde les champs en chaînes `DT_STR`, avec largeur suffisante (50 pour taux et date, 10 pour devise), afin de les envoyer vers les `VARCHAR` de staging. Vérifie l'absence d'une « colonne 0 » supplémentaire.
5. Place une **OLE DB Destination** dans le Data Flow. Crée/choisis une connexion OLE DB sur **`SSIS_Lab`** et la table `[dbo].[TauxChangeBruts]`.
6. Relie la **sortie bleue de données** de la source à la destination. Dans **Mappings**, fais correspondre les quatre colonnes **par nom**. `Id` et `DateInsertion` ne doivent **pas** être alimentés (valeurs automatiques côté SQL Server).
7. Vérifie les messages de validation ; si un composant a une croix rouge, n'essaie pas encore d'exécuter.

**Attention à la distinction :** une Flat File Source lit le contenu du fichier ; un Flat File Connection Manager définit *comment* le lire ; une OLE DB Destination écrit dans la base. Le chemin de données contient de vraies lignes, pas simplement un ordre d'exécution.

## 4. Exécuter et prouver le résultat (10 min)

Démarre le package dans Visual Studio. Dans SQL Server, exécute `07 - Ressources/04-06 - Premiers flux et exécution/SQL/01_verifications.sql`. Pour un **premier chargement dans une table vide**, `NbLignes = 8` ; répartition `CHF=2`, `EUR=3`, `USD=3` ; et zéro ligne en erreur dans les tests `TRY_CONVERT`.

| Constats | Signification | Première vérification |
|---|---|---|
| 1 colonne au lieu de 4 | Découpage CSV incorrect | séparateur dans `CM_CSV_Taux` |
| Erreur « truncation » | longueur de colonne insuffisante | types/tailles côté source et destination |
| 0 ligne chargée | erreur de connexion, de fichier ou d'exécution | progression / message SSIS |
| 16 lignes après 2 lancements | destination en insertion (append) | comportement normal à corriger au chapitre 05 |
| Les lignes apparaissent dans une autre base | mauvaise connexion | base par défaut du gestionnaire OLE DB |

## 5. Premier bilan

- **Source** = lecture des données ; **destination** = écriture ; **mappage** = correspondance des colonnes.
- Le `Data Flow Task` est une tâche du Control Flow. Son contenu est un pipeline de lignes.
- Un statut « vert » n'est pas une preuve suffisante : il faut **contrôler les données** par une requête.
- Relancer le package insère à nouveau les mêmes 8 lignes : le problème de réexécution sera traité au chapitre 05.

## 6. Exercices (ne pas regarder les corrigés)

[[Atelier 04-01 - Diagnostiquer un CSV]] · [[Atelier 04-02 - Préparer la table]] · [[Atelier 04-03 - Construire l’import]] · [[Atelier 04-04 - Vérifier le mapping]] · [[Atelier 04-05 - Lire une table AdventureWorks]] · [[Atelier 04-06 - Tester une seconde exécution]]

**Critère de validation du chapitre :** tu sais expliquer les trois composants, montrer les 8 lignes en base et expliquer pourquoi un deuxième lancement crée 16 lignes si la table n'a pas été vidée.

[[Chapitre 05 - Organiser les traitements|Chapitre suivant →]] · [[Chapitre 04 - Importer ses premières données|Sommaire]]
