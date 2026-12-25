---
title: "Chapitre 02 — Installer et préparer son environnement"
type: chapitre
parcours: ssis-lbd
partie: 1
ordre: 2
obligatoire: true
tags: [ssis, learning-by-doing, adventureworksdw2025]
---

# Chapitre 02 — Installer et préparer son environnement

[[00 - Accueil|Accueil]] · [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[00 - Guide du laboratoire SSIS|Guide du laboratoire]]

> [!info] Mission du chapitre
> Construire une **chaîne de travail vérifiable** : SQL Server 2025, Integration Services, Visual Studio et son extension SSIS, SSMS et `AdventureWorksDW2025`. Tu dois pouvoir expliquer ce qui est installé, à quoi cela sert et comment diagnostiquer les problèmes de connexion.

**Prérequis :** [[Chapitre 01 - Comprendre ETL et SSIS|chapitre 01]] ; accès à une machine Windows compatible ou à un poste distant Windows préparé par ton établissement. Des droits d'installation ou l'aide d'un administrateur sont nécessaires.

**Résultat observable :** tu peux ouvrir SSMS, voir `AdventureWorksDW2025`, exécuter une interrogation en lecture seule et vérifier que Visual Studio propose un projet **Integration Services Project**. Tu n'as **pas** encore à créer un ETL opérationnel.

## 1. Choisir un environnement stable

SSIS est lié à l'écosystème **Windows** et aux composants installés sur la machine de conception/exécution. Pour suivre intégralement les ateliers graphiques, choisis un PC Windows ou une machine virtuelle Windows à laquelle tu peux te connecter. Un client SSMS sur un poste ne prouve pas que le moteur SQL Server ni l'exécution SSIS sont présents.

| Composant | Rôle | Vérification pratique |
|---|---|---|
| **Moteur SQL Server 2025 Developer** | Héberge les bases et les tables | SSMS se connecte et `SELECT @@VERSION` retourne la version de l'instance |
| **Integration Services** | Composants d'exécution SSIS | Fonctionnalité installée avec le programme SQL Server (vérifier l'installation) |
| **SSMS** | Administration, restauration, requêtes | Explorateur d'objets et requête SQL réussie |
| **Visual Studio + SSDT** | Environnement de développement | Visual Studio démarre, composants SSDT installés |
| **Extension SQL Server Integration Services Projects** | Concepteur `.dtsx` et modèles SSIS | Modèle *Integration Services Project* visible et concepteur accessible |
| **AdventureWorksDW2025** | Base de référence de type entrepôt | Tables `dbo.DimCurrency`, `dbo.DimDate`, `dbo.FactCurrencyRate` accessibles |

**Point important :** installer « SQL Server Data Tools » sans l'extension **SSIS Projects** ne garantit **pas** le modèle de projet SSIS. Inversement, installer seulement Integration Services côté serveur ne fournit pas l'éditeur de packages.

Microsoft documente les extensions pour Visual Studio 2022 et 2026. Pour un nouveau poste, choisis une combinaison explicitement supportée par les notes de publication et vérifie la présence de la version de cible SQL Server 2025 dans les propriétés du projet. Les noms/menus varient selon la version et la langue de Visual Studio.

**Références actualisées :**

- [Installation SSIS — Microsoft](https://learn.microsoft.com/fr-fr/sql/integration-services/install-windows/install-integration-services?view=sql-server-ver17)
- [SSDT et extensions pour Visual Studio — Microsoft](https://learn.microsoft.com/fr-fr/sql/ssdt/download-sql-server-data-tools-ssdt?view=sql-server-ver17)
- [Résolution des problèmes extension SSIS — Microsoft](https://learn.microsoft.com/fr-fr/sql/ssdt/ssis-vs2022-troubleshooting-guide?view=sql-server-ver17)
- [Changements spécifiques à SSIS 2025 — Microsoft](https://learn.microsoft.com/fr-fr/sql/integration-services/what-s-new-in-integration-services-in-sql-server-2025?view=sql-server-ver17)

## 2. Installer SQL Server 2025 pour l'apprentissage

**Ne modifie pas une instance de production.** Utilise une installation Developer dans un environnement autorisé ; l'édition Express n'inclut pas SSIS. Si ton organisation fournit déjà SQL Server + SSIS, demande plutôt le nom du serveur, le mode d'authentification et les permissions nécessaires.

### Manipulation A — installer le moteur et SSIS

1. Télécharge SQL Server 2025 Developer depuis le [site Microsoft SQL Server](https://www.microsoft.com/en-us/sql-server/sql-server-downloads).
2. Démarre l'installation et choisis une installation autonome ou l'ajout de fonctionnalités selon le contexte.
3. Dans les fonctionnalités, installe **Database Engine Services** si tu as besoin du moteur local et **Integration Services** pour le runtime SSIS. Suis les prérequis et messages de la version utilisée ; les libellés peuvent varier.
4. Choisis l'instance par défaut ou note **exactement** le nom de l'instance nommée. Sur un poste local, les formes courantes sont `localhost` ou `localhost\NOM_INSTANCE`. Ne les confonds pas avec le nom de la base.
5. Active le mode d'authentification adapté à ton labo ; Windows Authentication est généralement le premier choix sur un poste Windows géré. N'écris pas de mot de passe en clair dans le cours ni dans Git.
6. À la fin, note l'édition, le nom d'instance et les composants effectivement installés dans ta fiche d'environnement.

**Résultat attendu :** le service du moteur SQL Server est démarré, et l'installation indique qu'Integration Services a été sélectionné. Cela **ne prouve pas encore** que Visual Studio possède le concepteur.

### Manipulation B — installer SSMS

1. Installe la version actuelle de [SQL Server Management Studio](https://learn.microsoft.com/fr-fr/sql/ssms/download-sql-server-management-studio-ssms).
2. Connecte-toi au moteur avec les paramètres réellement définis à l'étape A.
3. Exécute le script de vérification en lecture seule [[00 - Guide du laboratoire SSIS|`00_Diagnostic_Instance.sql`]].

```sql
SELECT @@SERVERNAME AS NomDuServeur;
SELECT SERVERPROPERTY('ProductVersion') AS VersionProduit;
SELECT DB_NAME() AS BaseCourante;
```

**Pourquoi ces trois valeurs ?** La première confirme le serveur auquel la session est connectée, la deuxième la version du moteur, la troisième le contexte de base actuellement actif. Aucune de ces trois valeurs ne certifie l'installation de l'extension SSIS Visual Studio.

### Manipulation C — installer Visual Studio et SSIS Projects

1. Installe Visual Studio (2022 ou 2026 selon prise en charge actuelle des extensions SSIS et contraintes de ton établissement).
2. Dans Visual Studio Installer, installe **SQL Server Data Tools (SSDT)** si nécessaire.
3. Démarre Visual Studio ; ouvre **Extensions > Manage Extensions** (ou **Gérer les extensions**).
4. Recherche **SQL Server Integration Services Projects** correspondant à ta version de Visual Studio et installe l'extension officielle Microsoft.
5. Redémarre Visual Studio quand l'installation le demande.
6. Ouvre **Create a new project** et recherche « Integration Services Project ».
7. Si le modèle est absent : confirme la version de Visual Studio, la compatibilité de l'extension, son activation, le redémarrage, puis consulte le guide de dépannage Microsoft. **Ne crée pas un projet SQL Database en guise de projet SSIS.**

**Résultat attendu :** le modèle « Integration Services Project » apparaît. La création d'un projet n'aura lieu qu'au chapitre 03.

## 3. Restaurer AdventureWorksDW2025

Le fichier de référence s'appelle **`AdventureWorksDW2025.bak`** : c'est la version *Data Warehouse*, différente d'`AdventureWorks2025.bak` (OLTP). Microsoft met les sauvegardes officielles à disposition sur la [page des exemples AdventureWorks](https://learn.microsoft.com/fr-fr/sql/samples/adventureworks-install-configure?view=sql-server-ver17).

### Manipulation D — restaurer dans SSMS

1. Télécharge **AdventureWorksDW2025.bak**, puis place-le dans un dossier auquel **le service SQL Server** peut accéder (ce n'est pas nécessairement le même compte que ta session Windows).
2. Dans SSMS, développe l'instance, puis **Databases > Restore Database…** (ou **Bases de données > Restaurer une base de données**).
3. Sélectionne **Device / Périphérique**, puis le fichier `.bak`.
4. Vérifie le nom **AdventureWorksDW2025** ainsi que les chemins proposés dans l'onglet de fichiers. Ne remplace **aucune base existante** sans décision explicite.
5. Démarre la restauration. Actualise le nœud Bases de données.
6. Si une erreur de chemin ou d'accès survient, relis le chemin sélectionné et les droits du compte de service SQL Server. Ne supprime pas les fichiers d'autres bases.

**Résultat attendu :** le nœud `AdventureWorksDW2025` existe. Le cours **ne fournit pas** la sauvegarde Microsoft dans notre ZIP : tu la télécharges depuis la source officielle, comme les fichiers du tutoriel SSIS.

### Manipulation E — contrôler les tables nécessaires

Dans une nouvelle requête SSMS, sélectionne la bonne base et lance :

```sql
USE [AdventureWorksDW2025];
GO
SELECT TOP (5)
       CurrencyKey,
       CurrencyAlternateKey,
       CurrencyName
FROM dbo.DimCurrency
ORDER BY CurrencyKey;
GO
SELECT COUNT(*) AS NombreTaux
FROM dbo.FactCurrencyRate;
GO
```

`TOP (5)` limite le nombre d'enregistrements présentés ; `ORDER BY` rend l'ordre des lignes déterministe sur la clé. `COUNT(*)` retourne un nombre qui dépend du contenu de la sauvegarde. **Ne recopie pas un chiffre trouvé dans une capture d'écran comme s'il était garanti.**

Tu peux exécuter le fichier fourni `01_Verifier_AdventureWorksDW2025.sql`, qui ajoute aussi des contrôles des tables `DimDate` et `FactCurrencyRate`.

> [!warning] Ne pas utiliser les tables de référence comme destination de TP
> Dans les futurs chapitres, nous chargerons des **tables de laboratoire séparées**. Le contenu restauré d'AdventureWorksDW2025 est une **source d'observation et de référence**. Les scripts du présent lot sont en lecture seule.

## 4. Préparer les fichiers de tutoriel et l'arborescence

Le didacticiel Microsoft *Créer un package ETL* utilise des fichiers externes, dont **`SampleCurrencyData.txt`**, disponibles dans l'archive officielle de tutoriel. Ils ne sont **pas** les mêmes que les données pédagogiques inventées.

1. Suis la [page du tutoriel Microsoft](https://learn.microsoft.com/fr-fr/sql/integration-services/ssis-how-to-create-an-etl-package?view=sql-server-ver17) vers les fichiers officiels.
2. Décompresse les fichiers dans un emplacement simple, par exemple `C:\SSIS-Lab\Sources\Microsoft`.
3. Note le chemin réel de **`SampleCurrencyData.txt`** et vérifie que tu peux lire le fichier, sans le modifier.
4. Crée également `C:\SSIS-Lab\Projets`, `C:\SSIS-Lab\Sorties` et `C:\SSIS-Lab\Rejets` (les deux derniers ne seront utilisés qu'à partir du chapitre 04 et au-delà).
5. Évite les chemins d'installation historiques inclus dans les vieux packages d'exemple : si un projet préexistant pointe vers `C:\Program Files\...`, ajuste ses connexions plutôt que de réorganiser ton disque pour satisfaire cet ancien chemin.

Tu peux suivre les chapitres 01 à 03 sans les fichiers de données du tutoriel, mais ils seront **indispensables à partir du chapitre 04**.

## 5. Diagnostiquer dans le bon ordre

| Symptôme | Vérifier en premier | Ne pas faire |
|---|---|---|
| Impossible de se connecter dans SSMS | Nom d'instance, service du moteur, authentification | Changer le nom de la base au hasard |
| Le modèle SSIS est absent | Extension SSIS Projects, compatibilité, redémarrage | Choisir « SQL Server Database Project » |
| La base DW n'existe pas | Sauvegarde téléchargée/restaurée sur la bonne instance | Écrire dans une base OLTP homonyme |
| Échec d'accès au `.bak` | Chemin accessible au compte de service SQL Server | Donner arbitrairement tous les droits administrateur |
| `Invalid object name 'dbo.DimCurrency'` | Base courante, restauration DW, schéma | Inventer les tables manquantes dans la base de référence |
| Le fichier source n'est pas trouvé | Chemin réel et existence de `SampleCurrencyData.txt` | Copier un nom de chemin obsolète sans vérifier |

## 6. Ateliers guidés et corrigés

> [!question]- Atelier 02.1 — Construire la liste des dépendances
> **Mission :** Détermine quels composants sont indispensables pour : A. restaurer une base ; B. concevoir un package ; C. exécuter un ETL graphiquement en local ; D. consulter les résultats.
>
> **À vérifier :** Chaque activité associée aux outils effectivement nécessaires.
>
> > [!tip]- Indice
> > Sépare conception, exécution et administration.
>
> > [!success]- Corrigé expliqué
> > **A :** moteur SQL Server et un client comme SSMS.
> > **B :** Visual Studio + SSDT selon installation + extension SSIS Projects.
> > **C :** environnement de conception et composants d’exécution SSIS disponibles.
> > **D :** SSMS et un accès au moteur de base.
> >
> > **Pourquoi cette solution :** SSIS et l’extension Visual Studio sont deux installations distinctes qui interviennent à des moments différents.


> [!question]- Atelier 02.2 — Interpréter le diagnostic moteur
> **Mission :** Exécute `SELECT @@SERVERNAME`, `SERVERPROPERTY('ProductVersion')` et `DB_NAME()`. Note ce que chacune de ces valeurs prouve et ce qu’elle ne prouve pas.
>
> **À vérifier :** Trois observations réelles et au moins une limite de chaque mesure.
>
> > [!tip]- Indice
> > Une session SQL en fonctionnement ne démontre pas la présence du concepteur graphique.
>
> > [!success]- Corrigé expliqué
> > **Serveur :** l’instance effectivement utilisée par SSMS.
> > **Version :** le moteur SQL répond et révèle sa version.
> > **Base courante :** contexte SQL de cette fenêtre.
> > **Limite commune :** aucune de ces valeurs n’installe ni ne vérifie l’extension SSIS dans Visual Studio.
> >
> > **Pourquoi cette solution :** Une installation SQL Server fonctionnelle ne suffit pas à créer les fichiers `.dtsx`.


> [!question]- Atelier 02.3 — Choisir la bonne sauvegarde
> **Mission :** Dans la liste Microsoft, justifie l’utilisation de `AdventureWorksDW2025.bak` pour une formation SSIS tournée vers les dimensions et faits.
>
> **À vérifier :** Bon nom de fichier ; explication sur OLTP versus DW.
>
> > [!tip]- Indice
> > DW signifie entrepôt de données.
>
> > [!success]- Corrigé expliqué
> > **Téléchargement :** `AdventureWorksDW2025.bak`, depuis la page Microsoft AdventureWorks. **Justification :** la base DW fournit les dimensions comme `DimCurrency` et la table de faits `FactCurrencyRate` utilisées pour apprendre les références et les taux.
> >
> > **Pourquoi cette solution :** Restaurer la sauvegarde OLTP par mégarde peut faire échouer les requêtes sur `dbo.DimCurrency`.


> [!question]- Atelier 02.4 — Contrôler les tables sans les modifier
> **Mission :** Exécute la requête de lecture sur `dbo.DimCurrency`, puis le comptage des lignes de `dbo.FactCurrencyRate`. Note le nombre observé sans inventer une valeur attendue.
>
> **À vérifier :** Le nom des trois colonnes et un comptage effectivement relevé dans SSMS.
>
> > [!tip]- Indice
> > Les deux requêtes de la section 3 utilisent seulement SELECT.
>
> > [!success]- Corrigé expliqué
> > **Requête de référence :**
> > ```sql
> > USE [AdventureWorksDW2025];
> > GO
> > SELECT TOP (5) CurrencyKey, CurrencyAlternateKey, CurrencyName
> > FROM dbo.DimCurrency ORDER BY CurrencyKey;
> > SELECT COUNT(*) AS NombreTaux FROM dbo.FactCurrencyRate;
> > ```
> > **Validation :** cinq devises au maximum et un entier non négatif pour les taux. Reporte la valeur que **ton serveur** produit.
> >
> > **Pourquoi cette solution :** On vérifie les noms de colonnes et la nature du résultat plutôt que de reproduire un nombre non exécuté.


> [!question]- Atelier 02.5 — Résoudre un modèle de projet manquant
> **Mission :** Visual Studio s’ouvre, mais « Integration Services Project » est introuvable. Rédige une procédure de diagnostic en quatre points, sans réinstaller tout SQL Server immédiatement.
>
> **À vérifier :** Quatre contrôles ordonnés et non destructifs.
>
> > [!tip]- Indice
> > Commence par le produit dont le modèle dépend.
>
> > [!success]- Corrigé expliqué
> > **1.** Vérifier que l’extension officielle SSIS Projects est installée.
> > **2.** Vérifier sa compatibilité avec la version exacte de Visual Studio.
> > **3.** Redémarrer Visual Studio / terminer l’installation différée.
> > **4.** Chercher le modèle par nom et consulter la page Microsoft de dépannage.
> >
> > **Pourquoi cette solution :** Réinstaller le moteur SQL ne crée pas, à lui seul, le modèle de projet de Visual Studio.


> [!question]- Atelier 02.6 — Diagnostiquer un fichier introuvable
> **Mission :** Le package du tutoriel annonce un chemin historique vers `SampleCurrencyData.txt`, alors que le fichier est dans `C:\SSIS-Lab\Sources\Microsoft`. Que faut-il modifier et que faut-il éviter ?
>
> **À vérifier :** Le point de configuration à ajuster et une mesure de protection des sources.
>
> > [!tip]- Indice
> > Un gestionnaire de connexion SSIS référence le chemin du fichier.
>
> > [!success]- Corrigé expliqué
> > **Solution :** contrôler l’existence et l’emplacement du fichier téléchargé puis modifier le chemin du **Flat File Connection Manager** du package pour pointer vers le fichier réel. Ne pas créer artificiellement l’ancien dossier `Program Files` et ne pas modifier la source de référence juste pour contourner l’erreur.
> >
> > **Pourquoi cette solution :** Les projets historiques contiennent des chemins d’exemple propres à la machine de leur auteur ; un labo reproductible doit les documenter et les paramétrer.


## 7. Contrôle de fin de chapitre

- [ ] Moteur SQL Server et SSMS opérationnels sur l'instance voulue.
- [ ] `AdventureWorksDW2025` visible ; lecture de `dbo.DimCurrency` et comptage de `dbo.FactCurrencyRate` réussis.
- [ ] Visual Studio affiche le modèle `Integration Services Project`.
- [ ] Chemin des sources Microsoft consigné (ou téléchargement planifié pour le chapitre 04).

- [ ] J'ai vérifié les prérequis et terminé les six ateliers. #suivi-ssis-lbd

**Suite :** [[Chapitre 03 - Créer et organiser son premier projet SSIS|Chapitre 03 — Créer et organiser un projet SSIS]]
