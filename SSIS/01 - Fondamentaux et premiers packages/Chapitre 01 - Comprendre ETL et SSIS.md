---
title: "Chapitre 01 — Comprendre ETL et SSIS"
type: chapitre
parcours: ssis-lbd
partie: 1
ordre: 1
obligatoire: true
tags: [ssis, learning-by-doing, adventureworksdw2025]
---

# Chapitre 01 — Comprendre ETL et SSIS

[[00 - Accueil|Accueil]] · [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[01 - Cartographie d'un pipeline|Fil rouge — étape 01]]

> [!info] Mission du chapitre
> Tu rejoins une équipe décisionnelle. Elle reçoit un fichier quotidien de taux de change et veut mettre ces données à disposition de son entrepôt. Avant de lancer Visual Studio, tu dois comprendre **ce qui entre, ce qui change et ce qui sort** d'un traitement ETL.

**Prérequis :** savoir reconnaître une table SQL et lire un résultat de requête simple. Le cours SQL Server précédent est un avantage, mais le vocabulaire indispensable est rappelé ci-dessous. **Aucune installation SSIS n'est nécessaire pour faire les six ateliers.**

**Résultat observable :** tu sais dessiner un flux ETL, distinguer les composants du produit SSIS, expliquer le rôle d'un package et concevoir des tests de données indépendants de l'interface graphique.

## 1. Le problème que SSIS résout

Une entreprise possède des données de ventes dans SQL Server, des taux de change dans un fichier texte et des informations produits dans une autre application. Consulter ces sources séparément est possible ; produire quotidiennement un rapport cohérent est plus difficile : les formats divergent, des codes sont absents, des fichiers arrivent plusieurs fois, et une erreur peut interrompre le chargement.

SSIS (**SQL Server Integration Services**) permet d'assembler visuellement des tâches d'extraction, de transformation, de chargement et d'orchestration. Il ne remplace pas SQL Server : le **moteur SQL** conserve les tables et exécute le T-SQL ; **SSIS** exécute le pipeline ; **SSMS** permet d'administrer et d'interroger ; **Visual Studio + extension SSIS** sert à concevoir les packages.

Un **ETL** comporte trois fonctions logiques :

| Étape | Question à résoudre | Exemple de notre fil rouge |
|---|---|---|
| **E — Extract** | D'où viennent les données ? | Lire un fichier plat de taux de change |
| **T — Transform** | Comment les rendre utilisables ? | Convertir les types, retrouver les clés de devise/date, isoler les rejets |
| **L — Load** | Où les stocker et comment vérifier ? | Charger une table de laboratoire, compter et comparer les lignes |

**Ne confonds pas ordre logique et composants graphiques.** Une transformation peut être faite en SQL avant lecture, dans une transformation SSIS ou après staging. Nous utiliserons progressivement ces trois possibilités. SSIS permet aussi de bâtir des flux ELT, où la transformation est principalement exécutée dans la base après chargement.

### Démonstration de raisonnement

Un fichier fictif contient les enregistrements suivants :

```text
Date;CodeDevise;Taux
2025-02-01;EUR;1.05
2025-02-01;GBP;1.25
2025-02-01;XXX;0.00
```

La colonne `Taux` semble numérique dans ce texte, mais **un fichier texte n'assure pas les types SQL**. Pour charger ces lignes de façon fiable, l'ETL doit vérifier le format des dates, interpréter le séparateur décimal, rechercher chaque code devise dans une table de référence et décider quoi faire du code inconnu `XXX`.

Dans ce cours, les trois lignes illustrent le raisonnement. **Ce ne sont pas les données officielles Microsoft.** Le projet principal utilisera les vrais fichiers du tutoriel *Creating a Simple ETL Package* et `AdventureWorksDW2025`.

## 2. Le modèle mental : Control Flow et Data Flow

Le **Control Flow (flux de contrôle)** répond à « quelles actions effectuer, et dans quel ordre ? ». Il peut vérifier qu'un fichier existe, préparer une table, démarrer un transfert, envoyer une notification ou lancer un autre package. Les tâches sont reliées par des contraintes de précédence.

Le **Data Flow (flux de données)** répond à « comment les lignes circulent-elles entre source, transformations et destination ? ». Il comporte typiquement une source, zéro ou plusieurs transformations, et une destination. Il est hébergé dans une **Data Flow Task** placée sur le Control Flow.

```text
Control Flow : [Préparation] ----> [Data Flow Task] ----> [Vérification]
                                        |
                           Data Flow : [Fichier] -> [Lookup] -> [Table SQL]
```

Ces deux diagrammes représentent **deux niveaux différents**. On ne relie pas une destination OLE DB directement à une Execute SQL Task : elles ne vivent pas au même niveau. Nous manipulerons leurs composants aux chapitres 04 et 05 ; pour l'instant il suffit de savoir les reconnaître et expliquer leur rôle.

## 3. De la solution au package

| Objet | Ce que c'est | Exemple de nom |
|---|---|---|
| Solution Visual Studio | Conteneur de projets de développement | `FormationSSIS.sln` |
| Projet SSIS | Groupe de packages, connexions de projet, paramètres | `Atelier_ETL_AdventureWorksDW` |
| Package | Unité de travail exécutable et déployable | `01_Import_Devises.dtsx` |
| Connection Manager | Configuration d'une connexion vers une source ou destination | SQL Server, fichier plat |
| Task | Opération du Control Flow | Data Flow Task, Execute SQL Task |
| Transformation | Opération sur des lignes du Data Flow | Lookup, Derived Column |
| SSISDB | Catalogue serveur de projets déployés | Utilisé plus tard, partie 4 |

Un package `.dtsx` **décrit** le traitement. Sa présence sur le disque ne prouve ni que les données ont été correctement chargées ni qu'il est déployé. Un fichier `.dtproj` **décrit le projet SSIS** : ce n'est pas une base SQL. Nous conserverons les projets créés dans Visual Studio pour éviter de générer des fichiers incompatibles manuellement.

## 4. Un véritable objectif métier : charger des taux de change

Microsoft propose un tutoriel où un fichier de taux de change est lu, ses clés de date et de devise sont recherchées, puis les lignes sont chargées dans **une copie de table de faits** compatible avec `AdventureWorksDW2025`. Deux `Lookup` servent à rattacher les valeurs métier aux clés de dimension. Le tutoriel ajoute ensuite les boucles, la journalisation et la gestion des erreurs.

Nous allons reprendre **la même logique et les mêmes familles de composants**, mais l'étendre ultérieurement pour auditer les lignes rejetées et pouvoir relancer les traitements. **Nous n'écrirons jamais directement dans les tables de référence de la sauvegarde AdventureWorksDW2025** ; un laboratoire distinct sera prévu au chapitre 04.

### Pourquoi les « résultats attendus » ne sont pas seulement un nombre ?

Une capture d'écran verte peut masquer un chargement incomplet. Pour notre fil rouge, il faudra contrôler :

- **Le nombre lu**, **le nombre accepté** et **le nombre rejeté**, qui doivent se réconcilier.
- **L'identité métier** des lignes : date + devise, pas leur simple position dans un fichier.
- **L'absence de doublons** après relance (abordée plus tard).
- **La provenance** et le diagnostic des anomalies.

## 5. Les notions qui peuvent être confondues

| Expression | Sens exact |
|---|---|
| **ETL** | Modèle de traitement ; ce n'est pas le nom d'un logiciel |
| **SSIS** | Produit Microsoft pour construire et exécuter des flux de données |
| **Package** | Unité logique de traitement enregistrée dans un fichier `.dtsx` |
| **Projet** | Ensemble cohérent de packages et paramètres |
| **SQL Server Database Engine** | SGBDR hébergeant les tables ; ce n'est pas l'éditeur graphique SSIS |
| **AdventureWorksDW2025** | Base d'exemple *data warehouse* à distinguer de la base OLTP AdventureWorks2025 |

## 6. Ateliers guidés et corrigés

> [!question]- Atelier 01.1 — Distinguer les logiciels
> **Mission :** Pour chacune des actions suivantes, nomme le bon outil : A. enregistrer des ventes dans une table ; B. concevoir un traitement graphique ; C. vérifier une requête SQL ; D. planifier plus tard un package déployé.
>
> **À vérifier :** Quatre rôles correctement associés, sans traiter SSMS comme un moteur de base.
>
> > [!tip]- Indice
> > Demande-toi si l’action concerne le stockage, la conception, l’interrogation ou l’exploitation.
>
> > [!success]- Corrigé expliqué
> > **A :** moteur de base SQL Server.
> > **B :** Visual Studio avec extension SSIS.
> > **C :** SSMS, connecté à SQL Server.
> > **D :** SQL Server Agent (vu en partie 4) et éventuellement le catalogue SSISDB.
> >
> > **Pourquoi cette solution :** La confusion la plus fréquente est de croire que SSMS exécute lui-même les tables. SSMS envoie des requêtes au moteur.


> [!question]- Atelier 01.2 — Séparer E, T et L
> **Mission :** Classe ces opérations : lire un CSV ; convertir un texte en date ; rechercher une clé devise ; insérer en table d’exercice ; retirer les lignes invalides.
>
> **À vérifier :** Une étape classée pour chaque opération, avec justification.
>
> > [!tip]- Indice
> > Les opérations qui changent la représentation ou la validité des lignes appartiennent à T.
>
> > [!success]- Corrigé expliqué
> > **Extraction :** lecture du CSV.
> > **Transformation :** conversion de date, recherche de clé devise, séparation des lignes invalides.
> > **Chargement :** insertion dans la table d’exercice.
> >
> > **Pourquoi cette solution :** Le contrôle de qualité fait partie du traitement de transformation, même s’il n’ajoute pas de nouvelle colonne.


> [!question]- Atelier 01.3 — Lire un diagramme à deux niveaux
> **Mission :** Explique où placer une Data Flow Task et où placer une source Flat File et un Lookup. Pour chaque niveau, écris la question à laquelle il répond.
>
> **À vérifier :** Aucune source directement placée sur le Control Flow.
>
> > [!tip]- Indice
> > La Data Flow Task est le conteneur ; ses composants sont à l’intérieur.
>
> > [!success]- Corrigé expliqué
> > **Control Flow :** contient la `Data Flow Task` et organise son exécution. Question : « quoi faire et quand ? »
> > **Data Flow :** à l’intérieur de la Data Flow Task, avec `Flat File Source` puis `Lookup` puis destination. Question : « que deviennent les lignes ? »
> >
> > **Pourquoi cette solution :** Un composant de flux de données ne remplace pas une tâche de contrôle ; cette séparation structure l’interface SSIS.


> [!question]- Atelier 01.4 — Reconnaître les artefacts
> **Mission :** Une équipe te donne `Analyse.sln`, `FluxDevises.dtproj` et `01_Devises.dtsx`. Identifie la solution, le projet et le package ; indique lequel contient le traitement visuel.
>
> **À vérifier :** Trois associations et le bon fichier contenant les tâches.
>
> > [!tip]- Indice
> > L’extension `.dtsx` correspond au package.
>
> > [!success]- Corrigé expliqué
> > **Solution :** `Analyse.sln`.
> > **Projet SSIS :** `FluxDevises.dtproj`.
> > **Package :** `01_Devises.dtsx`.
> > **Traitement visuel :** enregistré dans le package `.dtsx`.
> >
> > **Pourquoi cette solution :** Le projet référence des packages mais n’est pas lui-même le pipeline exécutable.


> [!question]- Atelier 01.5 — Définir les contrôles d’un import
> **Mission :** Pour 100 lignes lues, 92 sont acceptées et 8 rejetées. Propose deux tests qui détecteraient un mauvais chargement malgré une icône verte.
>
> **À vérifier :** Un contrôle de quantité et un contrôle de contenu.
>
> > [!tip]- Indice
> > Le premier test est une égalité de comptage ; le second concerne les clés ou le sens des données.
>
> > [!success]- Corrigé expliqué
> > **Test 1 :** vérifier que `100 = 92 + 8` et que la table de destination a reçu le nombre de nouvelles lignes attendu.
> > **Test 2 :** vérifier la correspondance date/devise et l’absence de clé devise non résolue parmi les 92 lignes acceptées.
> >
> > **Pourquoi cette solution :** Le statut d’exécution n’est qu’un signal technique. Les tests métier doivent vérifier l’intégrité du résultat.


> [!question]- Atelier 01.6 — Distinguer OLTP et DW
> **Mission :** Explique pourquoi le cours utilise `AdventureWorksDW2025` plutôt que seulement `AdventureWorks2025` et identifie le type de table qu’un import de taux doit alimenter.
>
> **À vérifier :** Un contraste opérationnel versus analytique, sans confondre dimension et fait.
>
> > [!tip]- Indice
> > Le suffixe DW signifie Data Warehouse.
>
> > [!success]- Corrigé expliqué
> > **AdventureWorks2025** représente un exemple transactionnel (OLTP) ; **AdventureWorksDW2025** modélise des données à analyser (dimensions et faits). Les taux de change seront reliés à des dimensions de date et de devise, puis chargés dans une table de **faits** de laboratoire.
> >
> > **Pourquoi cette solution :** Une dimension porte les attributs de référence ; une table de faits contient les mesures et clés associées. Les jointures détaillées viendront plus tard.


## 7. Synthèse et préparation du chapitre 02

Tu dois pouvoir raconter le parcours d'une ligne, du fichier source à la destination, et expliquer **pourquoi une exécution réussie ne garantit pas des données correctes**. Dans le chapitre 02, nous installerons les outils permettant de matérialiser ce modèle.

- [x] J'ai terminé et compris les six ateliers de ce chapitre. #suivi-ssis-lbd ✅ 2026-10-22

**Suite :** [[Chapitre 02 - Installer et préparer son environnement|Chapitre 02 — Installer et préparer son environnement]] · [[01 - Cartographie d'un pipeline|Jalon 01 du fil rouge]]
