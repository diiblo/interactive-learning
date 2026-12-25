---
title: "Chapitre 03 — Créer et organiser son premier projet SSIS"
type: chapitre
parcours: ssis-lbd
partie: 1
ordre: 3
obligatoire: true
tags: [ssis, learning-by-doing, adventureworksdw2025]
---

# Chapitre 03 — Créer et organiser son premier projet SSIS

[[00 - Accueil|Accueil]] · [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[02 - Squelette du projet SSIS|Fil rouge — étape 02]]

> [!info] Mission du chapitre
> Dans Visual Studio, créer un **vrai projet SSIS** et un premier package `.dtsx`, apprendre à reconnaître les surfaces du concepteur, sauvegarder les bons fichiers et préparer une connexion vers `AdventureWorksDW2025` sans charger ni modifier de données.

**Prérequis :** [[Chapitre 01 - Comprendre ETL et SSIS|01]] et [[Chapitre 02 - Installer et préparer son environnement|02]]. Le modèle *Integration Services Project* doit être visible dans Visual Studio ; la base `AdventureWorksDW2025` doit pouvoir être interrogée dans SSMS.

**Résultat observable :** ton dossier de travail comporte un projet SSIS créé dans Visual Studio, au moins un package enregistré, une configuration de cible vérifiée et une documentation permettant à un autre apprenant de le rouvrir.

## 1. Pourquoi commencer par le projet, avant le chargement ?

Un débutant veut souvent glisser tout de suite une source et une destination sur le concepteur. Pourtant, un ETL dépend de son **projet**, de ses **packages**, de ses **connexions** et de sa **version cible**. Une erreur sur ces éléments peut empêcher l'exécution, même si le dessin paraît correct.

Notre progression suit donc trois phases : **structure** (ce chapitre) → **premier flux de données fonctionnel** (chapitre 04) → **enchaînement des tâches** (chapitre 05). Aucun atelier de ce chapitre ne te demande de configurer un `Lookup`, de mapper des colonnes ou de créer une table de destination : ces opérations seront enseignées plus tard.

## 2. Créer la solution et le projet

### Manipulation A — nouveau projet SSIS

1. Ouvre **Visual Studio**. Dans la page d'accueil, choisis **Create a new project** (ou **Créer un projet**).
2. Recherche `Integration Services Project` dans la barre de recherche, ou retrouve-le sous les modèles Business Intelligence / Integration Services selon la version.
3. Sélectionne le modèle **Integration Services Project** de Microsoft. Attention : un modèle de **projet de base de données SQL** n'est pas un projet SSIS.
4. Nomme le projet **`Atelier_ETL_AdventureWorksDW`**.
5. Choisis un dossier accessible en écriture, par exemple `C:\SSIS-Lab\Projets`. Conserve une solution portant le même nom, sauf convention spécifique de ton établissement.
6. Clique sur **Create / Créer** puis attends le chargement du concepteur.
7. Sauvegarde toute la solution avec **File > Save All** (ou **Fichier > Enregistrer tout**).

**Ce que tu dois observer :** le panneau **Solution Explorer** contient un projet SSIS et généralement un dossier **SSIS Packages**. Certaines versions créent automatiquement un package initial nommé `Package.dtsx` ; d'autres présentations peuvent différer. Si celui-ci existe, tu vas le renommer plutôt que multiplier les packages sans raison.

### Manipulation B — enregistrer le premier package

1. Dans **Solution Explorer**, déroule `SSIS Packages`.
2. Si `Package.dtsx` existe, renomme-le en **`00_Diagnostic_Environnement.dtsx`** via le menu contextuel (ou ouvre le fichier et enregistre-le sous le nouveau nom selon les fonctions disponibles dans ta version).
3. Si aucun package n'est présent : clic droit sur **SSIS Packages > New SSIS Package**, puis renomme le fichier créé.
4. Double-clique sur le package. Repère ses onglets **Control Flow**, **Data Flow**, **Parameters**, **Event Handlers** et **Package Explorer** (leur ordre et leur traduction peuvent varier).
5. Clique sur un espace vide du package, puis ouvre la fenêtre **Properties / Propriétés** (`F4` est souvent utilisable). Regarde notamment `Name` et `Description` si ces propriétés sont présentes.
6. Donne une description explicite au package, par exemple « Diagnostic de structure du laboratoire — aucun transfert de données ». Enregistre.

> [!tip] Comment savoir si tu es au bon endroit ?
> Tu dois voir l'interface de conception SSIS (surface de travail et boîte à outils SSIS), et non un simple fichier XML affiché dans un éditeur de texte. Un éditeur XML peut montrer le contenu du `.dtsx`, mais ce n'est pas l'expérience d'apprentissage recherchée ici.

## 3. Prendre ses repères dans le concepteur

| Zone | Rôle | Manipulation à faire maintenant |
|---|---|---|
| **Solution Explorer** | Affiche les fichiers et packages du projet | Trouver et renommer le `.dtsx` |
| **SSIS Toolbox** | Liste tâches et composants disponibles | Repérer `Data Flow Task` et `Execute SQL Task` sans les configurer |
| **Control Flow** | Organise les tâches et leur ordre | Ouvrir l'onglet ; observer la surface vierge |
| **Data Flow** | Décrit le traitement des lignes d'une Data Flow Task | Reconnaître l'onglet ; ne pas chercher à charger des lignes tout de suite |
| **Connection Managers** | Références vers SQL Server, fichiers, etc. | Repérer le volet de gestion des connexions |
| **Properties** | Paramètres de l'objet sélectionné | Sélectionner le package et lire son nom |
| **Package Explorer** | Vue hiérarchique des objets du package | Ouvrir et comparer à la surface graphique |

**Une difficulté fréquente :** le composant `Data Flow Task` doit être placé dans **Control Flow**. Ensuite, on double-clique sur cette tâche pour ouvrir son **Data Flow** et y placer une source, une transformation ou une destination. Ce seront les gestes du chapitre 04 ; ici, tu dois seulement pouvoir les expliquer.

### Démonstration du principe de conteneur

Imagine un package qui contiendrait plus tard trois tâches : vérifier le fichier, charger ses lignes et vérifier les comptes. Il s'agit d'un **flux de contrôle**. La tâche centrale contiendrait, à l'intérieur, le passage de la source vers la destination. Ne confonds pas les flèches de précédence entre tâches et les chemins des lignes du Data Flow.

```text
Package 01_Import_Devises.dtsx
└── Control Flow
    ├── Execute SQL Task  (préparer, ch. 05)
    └── Data Flow Task    (charger, ch. 04)
        └── Data Flow : [Flat File Source] -> [Lookup] -> [OLE DB Destination]
```

Cet exemple sert à comprendre l'architecture. **Il n'est pas encore demandé de réaliser ce flux graphique**, car les connexions et les transformations n'ont pas été étudiées.

## 4. Choisir et vérifier la version cible

Une solution peut être ouverte dans une version de Visual Studio différente de celle du serveur qui exécutera le package. **La version cible du projet** doit correspondre aux versions réellement prises en charge par l'extension installée et par le serveur d'exécution.

### Manipulation C — vérifier les propriétés

1. Clic droit sur **le projet** `Atelier_ETL_AdventureWorksDW` (pas sur le package), puis **Properties**.
2. Recherche `TargetServerVersion` ou **Target Server Version** dans les propriétés du projet SSIS.
3. Vérifie que la cible correspond à la version de SQL Server prévue pour le laboratoire, **SQL Server 2025 si l'extension le permet**.
4. Si SQL Server 2025 **n'apparaît pas**, **ne choisis pas une autre valeur en prétendant travailler en 2025** : vérifie la compatibilité / version de l'extension et note le blocage.
5. Enregistre ; ne change pas d'autres propriétés au hasard.

Ce contrôle ne doit pas être confondu avec le numéro de version de **Visual Studio**. Visual Studio 2026 peut concevoir un projet qui cible une version SQL Server différente : ce sont deux notions distinctes.

## 5. Ajouter une connexion de lecture vers AdventureWorksDW2025

Nous allons créer une **configuration de connexion**, pas encore un chargement de lignes.

### Manipulation D — connexion SQL Server

1. Dans le concepteur, repère le volet **Connection Managers** au bas de la fenêtre ou le menu permettant d'ajouter une connexion.
2. Ajoute une connexion **OLE DB** vers une instance SQL Server ; la disponibilité du fournisseur/driver dépend de ce qui est installé sur le PC. Si aucun fournisseur approprié n'est disponible, **note le blocage et installe uniquement le driver Microsoft pris en charge** avant de continuer.
3. Dans la configuration, indique **le serveur et l'instance réellement vérifiés au chapitre 02**.
4. Choisis une méthode d'authentification autorisée par ton environnement. Ne mets pas un mot de passe dans les notes ou les captures diffusées.
5. Sélectionne **`AdventureWorksDW2025`** comme catalogue/base initiale.
6. Utilise le bouton **Test Connection / Tester la connexion** si l'interface le propose.
7. Enregistre la connexion et donne-lui un nom lisible, par exemple `CM_AdventureWorksDW_Lecture`.

**Résultat attendu :** la connexion référence explicitement `AdventureWorksDW2025` et son test aboutit **sur ta machine**. Le nom affiché n'accorde pas une permission en lecture seule : **les droits réels sont ceux du compte SQL**. Nous resterons sans modification de données et sans tâche de destination jusqu'au chapitre 04.

> [!warning] Ne partage pas des secrets
> Une chaîne de connexion peut contenir un nom de serveur interne, un compte ou des informations sensibles. Évite de partager les fichiers `.dtsx` et les captures avec des secrets. La gestion professionnelle des paramètres et informations sensibles sera traitée aux chapitres 15 et 22.

## 6. Sauvegarder, fermer, rouvrir : une compétence à part entière

### Manipulation E — test de persistance

1. Dans **Solution Explorer**, vérifie que `00_Diagnostic_Environnement.dtsx` apparaît une seule fois.
2. Enregistre tout.
3. Ferme Visual Studio, puis rouvre le fichier **`.sln`** depuis le dossier du projet.
4. Vérifie que le projet est chargé, que le package existe, que sa description est présente, et que le Connection Manager peut être inspecté.
5. Si le projet affiche des erreurs de chargement, examine la version de Visual Studio et de l'extension SSIS plutôt que de recréer les fichiers à la main.

Tu peux éventuellement **exécuter le package vide** depuis Visual Studio comme test de lancement du runtime. Une exécution verte d'un package vide montre seulement que le concepteur arrive à démarrer une exécution — **aucune donnée n'a été transférée**. N'interprète pas ce test comme une réussite de l'ETL.

### Le livrable attendu à cette étape

```text
C:\SSIS-Lab\Projets\
└── Atelier_ETL_AdventureWorksDW\
    ├── Atelier_ETL_AdventureWorksDW.sln  (emplacement possible)
    └── Atelier_ETL_AdventureWorksDW\
        ├── Atelier_ETL_AdventureWorksDW.dtproj
        └── 00_Diagnostic_Environnement.dtsx
```

La disposition exacte des dossiers peut varier selon les options de Visual Studio. **L'important est que les fichiers soient générés et réouvrables par le véritable concepteur**, pas qu'ils correspondent caractère par caractère à cet arbre.

## 7. Ateliers guidés et corrigés

> [!question]- Atelier 03.1 — Choisir le bon modèle
> **Mission :** Crée le projet `Atelier_ETL_AdventureWorksDW`. Justifie pourquoi tu n’as pas choisi un projet « SQL Server Database Project ».
>
> **À vérifier :** Projet SSIS présent dans Solution Explorer ; dossier SSIS Packages visible.
>
> > [!tip]- Indice
> > Le bon modèle crée une structure capable d’accueillir des packages `.dtsx`.
>
> > [!success]- Corrigé expliqué
> > **Procédure :** `Create a new project` → `Integration Services Project` → nom `Atelier_ETL_AdventureWorksDW`.
> > **Vérification :** le projet contient `SSIS Packages`. Un projet SQL Database manipule des objets de schéma SQL, mais n’est pas un projet d’orchestration SSIS.
> >
> > **Pourquoi cette solution :** Le mot « SQL » dans le nom d’un modèle ne suffit pas à caractériser SSIS.


> [!question]- Atelier 03.2 — Créer un package unique et identifiable
> **Mission :** Obtiens un package `00_Diagnostic_Environnement.dtsx` à partir du projet neuf, sans dupliquer inutilement `Package.dtsx`.
>
> **À vérifier :** Un seul package de diagnostic et une description explicite.
>
> > [!tip]- Indice
> > Selon ta version, le projet peut avoir créé un package initial.
>
> > [!success]- Corrigé expliqué
> > **Si `Package.dtsx` existe :** renomme-le en `00_Diagnostic_Environnement.dtsx`.
> > **Sinon :** clic droit `SSIS Packages` → `New SSIS Package`, puis renomme.
> > **Description :** « Préparation du projet — aucun ETL à ce stade ».
> >
> > **Pourquoi cette solution :** La convention de nom permet de distinguer le diagnostic du futur pipeline de devises.


> [!question]- Atelier 03.3 — Identifier les onglets de conception
> **Mission :** À partir du package ouvert, explique ce que montre Control Flow et pourquoi la source d’un fichier ne se place pas directement sur cette surface.
>
> **À vérifier :** Une phrase pour chacun des deux niveaux de conception.
>
> > [!tip]- Indice
> > Control Flow orchestre ; Data Flow déplace des lignes.
>
> > [!success]- Corrigé expliqué
> > **Control Flow** contient les tâches du package. **Une Flat File Source** est un composant de **Data Flow**, utilisé à l’intérieur d’une Data Flow Task. On place d’abord la Data Flow Task dans le Control Flow puis on ouvre son flux interne.
> >
> > **Pourquoi cette solution :** Le niveau de hiérarchie détermine quels objets sont disponibles dans l’outil graphique.


> [!question]- Atelier 03.4 — Vérifier la compatibilité de la cible
> **Mission :** Localise la propriété `TargetServerVersion`. Note sa valeur et explique quoi faire si SQL Server 2025 n’est pas proposé.
>
> **À vérifier :** Valeur relevée dans Visual Studio et diagnostic de compatibilité.
>
> > [!tip]- Indice
> > C’est une propriété du projet, pas une option de la connexion SQL.
>
> > [!success]- Corrigé expliqué
> > **Chemin :** clic droit sur le projet SSIS → `Properties` → `TargetServerVersion` (ou libellé voisin).
> > **Si 2025 n’est pas disponible :** vérifier la version/compatibilité de l’extension et du concepteur, ne pas annoncer un projet « ciblant 2025 » en utilisant une autre cible.
> >
> > **Pourquoi cette solution :** La version du serveur cible est une propriété de compilation/déploiement, distincte de la base sélectionnée par le gestionnaire de connexion.


> [!question]- Atelier 03.5 — Tester une connexion sans écrire en base
> **Mission :** Crée `CM_AdventureWorksDW_Lecture` vers la base DW, utilise le test de connexion et relève les champs que tu dois documenter sans exposer de secrets.
>
> **À vérifier :** Serveur/instance, base, type d’authentification, statut du test ; aucun mot de passe partagé.
>
> > [!tip]- Indice
> > L’étape ne demande ni SELECT dans un package ni écriture.
>
> > [!success]- Corrigé expliqué
> > **Configuration :** nouveau `OLE DB Connection Manager` → serveur réel → authentification autorisée → catalogue `AdventureWorksDW2025` → `Test Connection` → nom de connexion `CM_AdventureWorksDW_Lecture`.
> > **Documentation :** nom de serveur non sensible, version, base, type d’authentification et résultat du test ; masquer toute information secrète.
> >
> > **Pourquoi cette solution :** Tester la connexion vérifie l’accessibilité et le paramétrage ; cela ne valide pas encore le pipeline ETL.


> [!question]- Atelier 03.6 — Tester la persistance du projet
> **Mission :** Enregistre, ferme Visual Studio, rouvre la solution et constate si le package, son nom, sa description et la connexion ont été conservés.
>
> **À vérifier :** Quatre éléments retrouvés après redémarrage, ou erreur exacte documentée.
>
> > [!tip]- Indice
> > Ne compare pas un `.dtsx` à un document Word : ouvre-le dans son concepteur.
>
> > [!success]- Corrigé expliqué
> > **Contrôle réussi :** solution `.sln` chargée ; projet `.dtproj` visible ; package `00_Diagnostic_Environnement.dtsx` conservé ; gestionnaire de connexion présent.
> > **Si échec :** documenter le message et vérifier en priorité extension, cible et emplacement de fichiers.
> >
> > **Pourquoi cette solution :** Une sauvegarde qui s’ouvre à nouveau est un meilleur critère de livraison qu’une capture d’écran juste après la création.


## 8. Quand considérer ce chapitre terminé ?

Tu as validé le chapitre si ton projet existe réellement, si tu sais le rouvrir et si tu peux expliquer **ce qui est configuré et ce qui ne l'est pas**. Il est normal qu'aucune ligne n'ait encore été chargée : le chapitre 04 enseignera pas à pas Flat File Source, Data Flow Task, connexion de destination et mappage.

- [ ] J'ai créé et rouvert un projet SSIS contenant le package de diagnostic.
- [ ] J'ai identifié Control Flow, Data Flow, SSIS Toolbox et Connection Managers.
- [ ] J'ai vérifié la version cible et le test de connexion vers AdventureWorksDW2025.

- [ ] J'ai terminé les six ateliers et le projet est réouvrable. #suivi-ssis-lbd

**Suite :** [[02 - Squelette du projet SSIS|Jalon 02 du fil rouge]] · [[00 - Programme complet des 30 chapitres|Programme des prochains chapitres]]
