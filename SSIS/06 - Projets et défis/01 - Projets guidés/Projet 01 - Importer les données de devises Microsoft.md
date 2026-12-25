# Projet 01 — Importer les données de devises Microsoft

**Fin de la partie I (chapitres 01 à 06)** · Durée indicative : 1 h 30 à 2 h 30.

## Contexte professionnel

Une équipe reçoit un fichier historique de taux de change fourni dans les exemples SSIS Microsoft. Elle veut le conserver dans une table de réception SQL Server **sans modifier les tables de démonstration AdventureWorksDW2025**. Tu dois créer un package SSIS qui (1) prépare la table, (2) charge le fichier, (3) vérifie le volume, et (4) fournit une preuve.

## Ressources officielles

- Suivre la page Microsoft [SSIS How to Create an ETL Package](https://learn.microsoft.com/en-us/sql/integration-services/ssis-how-to-create-an-etl-package?view=sql-server-ver17) et son lien de téléchargement des fichiers du tutoriel, notamment `Creating a Simple ETL Package.zip`.
- Décompresser et retrouver `SampleCurrencyData.txt`. Vérifier le **format réel du fichier** dans un éditeur de texte et dans l'aperçu de connexion SSIS. Dans l'exemple Microsoft, les données de devise sont présentées sous forme de **colonnes à largeur fixe** ; ne pas y appliquer sans vérification le séparateur virgule du CSV de nos ateliers.
- Disposer de SQL Server, de Visual Studio/SSDT, et de `AdventureWorksDW2025` restaurée (pour poursuivre ensuite le tutoriel Microsoft de chargement des dimensions). **Notre projet 01 charge seulement une table `SSIS_Lab`**.

## Livrable technique

`P01_ImporterCurrencyMicrosoft.dtsx` avec une source fichier plat, une destination OLE DB et des tâches de contrôle. La table cible est `SSIS_Lab.dbo.TauxChangeMicrosoft`, créée par `00_preparation.sql` : quatre colonnes `VARCHAR` pour accueillir les valeurs brutes, plus une clé `Id` et un horodatage alimentés par SQL Server.

### Étape 1 — Identifier la structure

Ouvre le fichier Microsoft. Relève dans une note : nombre de lignes de données, colonnes `AverageRate`, `CurrencyID`, `CurrencyDate`, `EndOfDayRate`, largeurs/positions ou autres délimiteurs **observés**. Consulte le tutoriel Microsoft, leçon 1, pour reproduire l'interprétation du fichier. Ne copie pas nos positions de CSV, car ce sont deux sources différentes. Si tu ne peux pas télécharger les fichiers officiels, arrête ici et réalise d'abord le scénario autonome de fin de partie avec notre CSV.

### Étape 2 — Préparer la cible

Dans SSMS :

```sql
USE SSIS_Lab;
TRUNCATE TABLE dbo.TauxChangeMicrosoft;
SELECT COUNT(*) AS Avant FROM dbo.TauxChangeMicrosoft;
```

**Attention :** seulement `SSIS_Lab`, jamais les tables `AdventureWorksDW2025`. Tu peux aussi créer une Execute SQL Task de préparation dans ton package.

### Étape 3 — Configurer l'import

1. Dans Visual Studio, crée un package propre à ce projet.
2. Insère un **Data Flow Task** dans **Control Flow**.
3. Dans **Data Flow**, configure **Flat File Source** sur `SampleCurrencyData.txt`. Choisis **Fixed width** si le fichier réel confirme ce format, puis ajuste les colonnes et l'aperçu selon le tutoriel Microsoft. Les champs de la table de réception sont textuels ; évite ici les `Lookup` de la leçon 1 complète de Microsoft.
4. Configure **OLE DB Destination** sur `SSIS_Lab.dbo.TauxChangeMicrosoft`. Mappe explicitement les quatre colonnes aux champs de même nom. Vérifie que `Id` et `DateInsertion` sont laissés sans mapping.
5. Dans Control Flow, ajoute un **Execute SQL Task** avant l'import pour vider `dbo.TauxChangeMicrosoft`. Relie-le en **Success**.
6. Après l'import, ajoute une tâche SQL de contrôle qui échoue si la table reste vide :

```sql
IF NOT EXISTS (SELECT 1 FROM dbo.TauxChangeMicrosoft)
    THROW 50002, N'Aucune ligne importee depuis le fichier Microsoft.', 1;
```

### Étape 4 — Tester

Lance le package. Exécute ensuite `07 - Ressources/04-06 - Premiers flux et exécution/SQL/03_controle_projet_microsoft.sql`. Compare le nombre importé au nombre réel de lignes de données du fichier ; **aucun total numérique universel n'est supposé**. Vérifie plusieurs dates et codes devise, puis relance le package : le nombre doit rester le même si le vidage se déroule avant l'import.

### Étape 5 — Tester un incident

Remplace temporairement le chemin du fichier par un chemin invalide ; capture le **premier message d'erreur explicatif**. Restaure le chemin puis relance et revérifie le nombre de lignes.

## Conditions de réussite

- [ ] Le fichier Microsoft provient bien des ressources du tutoriel.
- [ ] L'aperçu montre les quatre colonnes correctement séparées.
- [ ] Les lignes sont visibles dans `SSIS_Lab.dbo.TauxChangeMicrosoft`.
- [ ] Le nombre en table correspond au nombre **observé** dans la source.
- [ ] Deux exécutions successives n'accumulent pas de doublons.
- [ ] Un échec de fichier est diagnostiqué et corrigé.
- [ ] Une note de livraison indique package, fichier, captures/messages pertinents, SQL de contrôle, résultats et limites.

## Variante de secours (sans téléchargement Microsoft)

Si l'archive officielle n'est pas disponible, duplique le traitement du chapitre 05 avec `taux_change_tp.csv` et la table `dbo.TauxChangeBruts` ; démontre alors les 8 lignes après chaque lancement. **Cette variante est un entraînement autonome**, elle ne doit pas être présentée comme un import du fichier Microsoft.

[[Chapitre 04 - Importer ses premières données|Sommaire]] · [[Tableau de bord|Validation]]
