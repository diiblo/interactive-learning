---
title: "Chapitre 01 — Découvrir SQL Server et installer AdventureWorks2025"
type: chapitre
parcours: sql-server-lbd
partie: 1
ordre: 1
obligatoire: true
tags: [sql-server, adventureworks2025, fondamentaux]
---

# Chapitre 01 — Découvrir SQL Server et installer AdventureWorks2025

> [!info] Navigation
> [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[Installer SQL Server et AdventureWorks2025|Guide d'installation]]

**Mission de ce chapitre :** mettre en place une instance d'apprentissage, restaurer la véritable base `AdventureWorks2025` et exécuter des requêtes de contrôle en lecture seule.

**Prérequis :** aucun en SQL. Il faut pouvoir installer des logiciels sur un environnement autorisé (ou disposer d'une instance SQL Server 2025 mise à disposition).

**Compétences obtenues :** distinguer moteur, base et SSMS ; reconnaître le rôle d'une table, d'une ligne, d'une colonne et d'un schéma ; choisir la bonne base ; exécuter un premier `SELECT`.

## 1. Pourquoi travailler avec une base relationnelle ?

Imagine une entreprise industrielle qui vend des vélos et des accessoires. Les produits ont des noms, des prix et des caractéristiques. Les personnes (employés, clients ou contacts) possèdent des noms et prénoms ; les commandes relient plus tard des acheteurs à des articles. Un simple fichier devient difficile à partager, sécuriser et analyser.

Dans une **base de données relationnelle**, les informations sont organisées en **tables** :

| Élément | Dans notre cours | Ce qu'il représente |
|---|---|---|
| Base | `AdventureWorks2025` | Ensemble d'informations de l'entreprise fictive Adventure Works |
| Schéma | `Production` | Groupe d'objets liés à l'activité de production |
| Table | `Production.Product` | Collection des produits |
| Ligne | Une ligne de `Production.Product` | Un produit |
| Colonne | `Name` | Le nom d'un produit |

Le nom complet `Production.Product` se lit **schéma.table**. Il ne s'agit pas d'un fichier sur ton disque : c'est un objet géré par le moteur SQL Server.

Un **SGBD** gère le stockage, les requêtes, la sécurité et l'accès concurrent. SQL Server est un **SGBDR**, c'est-à-dire un SGBD qui suit le modèle relationnel. Un SGBDR reste donc un SGBD ; « relationnel » précise son type.

**SQL** est un langage pour interroger et manipuler les données. **T-SQL**, la variante Microsoft utilisée ici, ajoute des fonctionnalités propres à SQL Server. SSMS (SQL Server Management Studio) sert à écrire et envoyer les instructions au moteur : **SSMS n'est pas le moteur**.

## 2. Pourquoi AdventureWorks plutôt qu'une table inventée ?

`AdventureWorks2025` est la base d'exemple **OLTP** officielle de Microsoft. Elle comporte plusieurs schémas, dont `Production`, `Person` et `Sales`. Nous commencerons avec **`Production.Product` et `Person.Person`** ; lorsque les jointures seront enseignées, nous relierons plusieurs tables. Nous n'avons donc pas besoin de fabriquer un faux catalogue pour apprendre `SELECT`.

Trois noms se ressemblent mais désignent des jeux de données différents :

- **`AdventureWorks2025`** : version transactionnelle complète **utilisée dans ce cours** ;
- `AdventureWorksDW2025` : version entrepôt de données (data warehouse), **non utilisée** pour ces exercices ;
- `AdventureWorksLT2025` : version allégée, dont la structure est différente, **non interchangeable** avec nos requêtes.

Le script de ce lot ne modifie **jamais** AdventureWorks. L'installation est une **restauration de sauvegarde**, pas un exercice de création de tables. Les opérations d'écriture viendront bien plus tard, dans une base de laboratoire séparée.

## 3. Préparer SQL Server et SSMS

Le poste de référence utilise **SQL Server 2025** et SSMS. Si ton entreprise fournit déjà une instance SQL Server 2025, tu n'as pas à réinstaller le moteur : demande simplement l'autorisation de restaurer la base d'entraînement, ou une instance où elle est déjà présente.

**Procédure détaillée :** [[Installer SQL Server et AdventureWorks2025]]. L'ordre conseillé est le suivant :

1. Vérifier la présence du **moteur SQL Server 2025**, et pas seulement de SSMS.
2. Installer / ouvrir **SSMS**, puis se connecter à la bonne instance (son nom dépend de ton installation).
3. Télécharger **`AdventureWorks2025.bak`** sur la page Microsoft indiquée dans le guide.
4. Dans SSMS, utiliser **Bases de données → Restaurer la base de données… → Appareil** ; choisir la sauvegarde et vérifier les emplacements des fichiers avant de valider.
5. Actualiser l'Explorateur d'objets et vérifier que `AdventureWorks2025` apparaît.

> [!warning] Sécurité
> Ne restaure pas la sauvegarde sur une instance de production sans validation de son administrateur. N'utilise pas « écraser la base existante » pour résoudre un échec : cela pourrait détruire des données. Si tu vois déjà une base du même nom, demande sa provenance avant d'agir.

## 4. Écrire et lancer une première instruction

Dans SSMS, ouvre **Nouvelle requête** sur ton serveur d'apprentissage. Choisis `AdventureWorks2025` dans le sélecteur de base, puis exécute :

```sql
SELECT DB_NAME() AS BaseActive;
```

Explication : `SELECT` demande un résultat, `DB_NAME()` est une fonction qui renvoie le nom de la base active, et `AS BaseActive` donne un titre lisible à la colonne. Le point-virgule termine l'instruction. Clique sur **Exécuter** (ou F5). La grille doit contenir **une ligne** ; si la bonne base est sélectionnée, la valeur est `AdventureWorks2025`.

Pour rendre le contexte explicite, tu peux précéder ta requête de :

```sql
USE [AdventureWorks2025];
SELECT DB_NAME() AS BaseActive;
```

`USE` choisit le contexte de base pour les instructions qui suivent dans cette fenêtre. C'est important : être connecté au bon *serveur* n'implique pas que la bonne *base* soit sélectionnée. `USE` n'altère pas les données.

### Notre première donnée métier

```sql
USE [AdventureWorks2025];
SELECT Name
FROM Production.Product;
```

Lis-la comme une phrase : **sélectionner** (`SELECT`) la colonne `Name`, **depuis** (`FROM`) la table `Product` du schéma `Production`. SQL Server affiche des noms de produits. Les lignes ne sont **pas garanties dans un ordre donné** : nous étudierons le tri au chapitre 03.

> [!note] Juste assez de syntaxe pour démarrer
> Les mots-clés SQL sont présentés en majuscules pour la lisibilité ; ce n'est pas une obligation. Les noms d'objets, eux, doivent correspondre à ce qui existe dans ta base. Tu peux conserver `Production.Product` avec son point, sans le confondre avec une extension de fichier.

## 5. Se repérer dans SSMS et diagnostiquer les erreurs courantes

Déplie **Bases de données → AdventureWorks2025 → Tables**. Le nom d'une table est précédé de son schéma : `Production.Product` et `Person.Person` sont des objets différents. Une table possède des **colonnes** que SSMS permet d'afficher en développant son nœud.

| Symptomatique | Explication probable | Action |
|---|---|---|
| SSMS est ouvert, mais la connexion échoue | Le moteur est arrêté ou le nom d'instance est erroné | Contrôler l'instance et l'authentification autorisée |
| `AdventureWorks2025` est introuvable | La restauration n'a pas eu lieu, ou sur une autre instance | Vérifier l'Explorateur et la connexion |
| `Invalid object name 'Production.Product'` | Mauvaise base active ou restauration incorrecte | Exécuter `SELECT DB_NAME()` et vérifier la table |
| `SELECT` retourne des lignes mais dans un ordre différent | Sans tri, aucun ordre n'est garanti | Attendre le chapitre 03 pour demander un classement |
| Une requête fonctionne sous un compte mais pas un autre | Permissions différentes | Demander les autorisations de lecture, ne pas contourner la sécurité |

Les commentaires SQL permettent d'expliquer le code ; le texte après `--` sur la même ligne n'est pas exécuté :

```sql
-- Lecture de noms de produits dans AdventureWorks2025.
SELECT Name FROM Production.Product;
```

## 6. Exercices — maîtriser l'environnement avant de continuer

Les exercices sont à réaliser **sans `WHERE`, sans jointure et sans création de table**. Les réponses peuvent être contrôlées dans SSMS.

> [!question]- Atelier 01.1 — Distinguer le moteur, l’outil et la base
> **À faire :** Associe SQL Server, SSMS et AdventureWorks2025 à leurs trois rôles respectifs, puis écris dans SSMS une instruction qui affiche le nom de la base active.
>
> **Vérification :** La grille contient une seule ligne et une colonne intitulée `BaseActive`. Sa valeur est `AdventureWorks2025` si tu es dans la bonne base.
>
> > [!tip]- Indice facultatif
> > La fonction de diagnostic s'appelle `DB_NAME()`. Tu peux reprendre le modèle de la section 4.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT DB_NAME() AS BaseActive;
> > ```
> >
> > **Pourquoi cela fonctionne :** `USE` fixe le contexte de la fenêtre de requête et `DB_NAME()` le confirme. SQL Server est le moteur, SSMS l'interface, AdventureWorks2025 la base ; ne confonds pas ces trois niveaux.

> [!question]- Atelier 01.2 — Lire une vraie colonne métier
> **À faire :** Écris une requête qui affiche uniquement les noms des produits de la table `Production.Product`.
>
> **Vérification :** Une grille apparaît avec **une colonne** (`Name`) et plusieurs lignes ; leur ordre est indifférent.
>
> > [!tip]- Indice facultatif
> > Un nom de table qualifié s'écrit `Production.Product` ; `FROM` désigne la provenance et `SELECT` les colonnes.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT Name
> > FROM Production.Product;
> > ```
> >
> > **Pourquoi cela fonctionne :** `Name` est une colonne réelle de la table. Rien ne modifie les données ; la requête produit simplement une projection d'une colonne.

> [!question]- Atelier 01.3 — Changer de schéma sans changer de base
> **À faire :** Après avoir vérifié la base active, affiche uniquement la colonne `FirstName` de `Person.Person`.
>
> **Vérification :** L'instruction fonctionne dans **la même base** et affiche une seule colonne (`FirstName`) contenant des prénoms.
>
> > [!tip]- Indice facultatif
> > `Person` est le schéma ; `Person.Person` est le nom qualifié de la table.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT FirstName
> > FROM Person.Person;
> > ```
> >
> > **Pourquoi cela fonctionne :** Le schéma est le conteneur logique de la table. Le passage de `Production.Product` à `Person.Person` ne demande aucune autre connexion.

> [!question]- Atelier 01.4 — Documenter une première requête
> **À faire :** Ajoute au-dessus d'une requête de consultation de produits un commentaire expliquant ce qu'elle retourne, puis donne le titre `NomDuProduit` à la colonne affichée.
>
> **Vérification :** La grille ne contient qu'une colonne nommée `NomDuProduit`. Le commentaire ne figure pas dans les résultats.
>
> > [!tip]- Indice facultatif
> > Un commentaire de ligne commence par `--`. L'alias vient après le nom de colonne, introduit par `AS`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > -- Consulter les noms des produits sans les modifier.
> > SELECT Name AS NomDuProduit
> > FROM Production.Product;
> > ```
> >
> > **Pourquoi cela fonctionne :** `--` est ignoré à l'exécution ; `AS` ne renomme que la colonne de sortie, jamais la colonne réelle de la table.

## 7. Vérifier ses acquis

1. Une connexion SSMS réussie garantit-elle que la bonne base est active ?
2. Pourquoi `SELECT Name FROM Production.Product;` est-il une requête en lecture seule ?
3. Dans `Person.Person`, quel morceau du nom désigne le schéma ?
4. Pourquoi ne pas exiger un ordre précis des noms affichés ?

> [!success]- Réponses commentées
> 1. Non. Une connexion cible un serveur ; le contexte de base dépend de la fenêtre. `DB_NAME()` le révèle. 2. `SELECT` ne modifie pas la table ; il lit la colonne indiquée. 3. Le premier `Person` est le schéma ; le second est le nom de table. 4. Sans `ORDER BY`, SQL Server ne promet aucun ordre de restitution.

- [x] **Chapitre 01 validé** : base restaurée, quatre ateliers compris et reproduits. #suivi-sql-server-lbd ✅ 2026-11-18

**Suite :** [[Chapitre 02 - Lire des données avec SELECT|Chapitre 02 →]] · [[00 - Sommaire des fondamentaux|Sommaire]]
