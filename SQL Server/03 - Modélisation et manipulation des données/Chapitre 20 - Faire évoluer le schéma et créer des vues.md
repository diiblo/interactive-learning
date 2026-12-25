---
title: "Chapitre 20 — Faire évoluer le schéma et créer des vues"
type: chapitre
parcours: sql-server-lbd
partie: 3
ordre: 20
obligatoire: true
tags: [sql-server, modelisation, laboratoire, alter-view]
---

# Chapitre 20 — Faire évoluer le schéma et créer des vues

> [!info] Navigation
> [[Chapitre 19 - Modifier et supprimer des données sans accident|← Chapitre 19]] · [[00 - Sommaire de la modélisation et des manipulations|Sommaire de la partie 3]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 21 - Sécuriser les opérations avec les transactions|Chapitre 21 →]]

**Mission métier :** faire évoluer une base déjà remplie, sans effacer l'historique, puis construire une vue stable pour les rapports commerciaux.

**Prérequis :** modèle relationnel et contraintes (16–17), insertions (18), modifications contrôlées (19), jointures et agrégations (09 et 08). **Environnement :** `LBD_GestionCommerciale`, jamais AdventureWorks pour les écritures.

**Objectifs :** inspecter un schéma, ajouter une colonne et une contrainte avec `ALTER TABLE`, distinguer migration et réinitialisation, créer et modifier une vue, expliquer les limites de `ORDER BY` dans une vue, vérifier qu'une modification structurelle conserve les données.

> [!important] Deux terrains d'essai
> Le script `40 - Essais ALTER TABLE sur Ex20.sql` crée un bac `dbo.Ex20_Article` indépendant et y applique une migration simple. Le script `42` fait ensuite **une évolution volontaire de la table métier `dbo.Produit`** (ajout de `StockAlerte`) et crée une vue de commandes. Ce second changement est **durable** dans le laboratoire et doit être effectué seulement après avoir vérifié la base cible et le modèle.

## 1. Une table vivante peut évoluer

Au chapitre 17, `CREATE TABLE` définissait la structure initiale d'une table. Une application peut ensuite réclamer de nouvelles informations : seuil d'alerte, date de vérification, statut supplémentaire. On ne peut pas se contenter de supprimer la table puis de la recréer : on perdrait les commandes et leurs références, et les clés étrangères pourraient empêcher l'opération.

On commence donc par une **inspection** :

```sql
USE [LBD_GestionCommerciale];

SELECT c.name AS Colonne, ty.name AS TypeSQL,
       c.max_length AS TailleOctets, c.is_nullable AS Nullable
FROM sys.columns AS c
INNER JOIN sys.types AS ty ON ty.user_type_id = c.user_type_id
WHERE c.object_id = OBJECT_ID(N'dbo.Produit', N'U')
ORDER BY c.column_id;
```

`sys.columns` décrit les colonnes réellement présentes ; `sys.types` donne leur type. La longueur de `nvarchar` est exprimée ici **en octets**, pas en nombre de caractères. Avant une migration, il faut connaître l'état actuel : une table homonyme peut avoir un schéma différent dans une autre base.

## 2. Ajouter une colonne avec `ALTER TABLE`

Une nouvelle colonne peut être nullable ou obligatoire. Sur une table déjà remplie, ajouter une colonne obligatoire nécessite de définir ce que valent les lignes existantes. Une valeur par défaut explicite résout un cas courant.

```sql
-- À lancer une seule fois sur le bac Ex20_Article après sa création.
ALTER TABLE dbo.Ex20_Article
ADD StockAlerte int NOT NULL
    CONSTRAINT DF_Ex20_StockAlerte DEFAULT (5) WITH VALUES;
```

**Décortiquons :** `ALTER TABLE` change la définition de la table existante ; `ADD` introduit `StockAlerte` ; `NOT NULL` interdit les absences ; `DEFAULT (5)` fournira une valeur aux prochaines insertions qui omettent cette colonne ; `WITH VALUES` indique de remplir les lignes existantes dans les cas applicables. Ici, avec `NOT NULL` et un défaut, les anciennes lignes obtiennent la valeur 5.

Une erreur fréquente est de croire que `DEFAULT` empêche toute saisie négative : **non**. Il s'active quand la colonne n'est pas renseignée ou quand `DEFAULT` est explicitement demandé, mais il ne valide pas les nombres fournis.

## 3. Ajouter une contrainte sur des données déjà présentes

```sql
ALTER TABLE dbo.Ex20_Article WITH CHECK
ADD CONSTRAINT CK_Ex20_StockAlerte
CHECK (StockAlerte >= 0);
```

`CHECK` contrôle la nouvelle valeur, et `WITH CHECK` demande la validation des lignes existantes. Si elles ne respectent pas la règle, SQL Server peut refuser la création de la contrainte : il faut **réparer les données correctement**, pas désactiver la vérification pour masquer le problème.

Pour comparer, les trois règles ont des missions différentes :

| Règle | Garantit quoi ? | Ne garantit pas quoi ? |
|---|---|---|
| `NOT NULL` | La valeur n'est pas `NULL` | Que cette valeur soit positive |
| `DEFAULT (5)` | Une valeur est proposée si le champ est omis | Que toute valeur explicite soit valide |
| `CHECK (StockAlerte >= 0)` | Un stock d'alerte négatif est interdit (si non-null garanti ici) | Que les produits sont effectivement en stock |

Si la colonne existe déjà, une deuxième exécution de `ALTER TABLE ... ADD StockAlerte` échoue. Les scripts fournis comprennent un **garde `COL_LENGTH(...) IS NULL`**, un usage avancé fourni entièrement, pour permettre une relance séquentielle raisonnable sans ajouter la même colonne deux fois. Ce garde ne vérifie **pas** que le schéma préexistant est correct ; l'inspection reste indispensable.

## 4. Faire évoluer une colonne ou une contrainte : analyser l'impact

`ALTER TABLE ... ALTER COLUMN` change le type ou la nullabilité d'une colonne. Une conversion de données incompatible, une dépendance de vue ou un index peut faire échouer l'opération. Avant de modifier `PrixCatalogue`, demande-toi : quelles valeurs existent, quels objets dépendent de la colonne et quels traitements supposent sa précision actuelle ?

**Nous n'exécutons pas d'`ALTER COLUMN` risqué sur les tables métier pendant ce lot.** Les exercices portent sur l'ajout sûr de champs et de contraintes, qui est suffisant pour comprendre la démarche sans provoquer une migration irréversible.

De même, `DROP TABLE` et `DROP COLUMN` détruisent de la structure (et souvent des données). Ce n'est pas l'outil normal d'une mise à jour pédagogique. Pour un vrai déploiement, on prépare un script de migration, une sauvegarde, un contrôle des dépendances et un plan de retour arrière.

## 5. Une vue est une requête nommée

Une **vue** expose un résultat logique comme s'il s'agissait d'une table à consulter. Une vue SQL Server ordinaire **ne stocke pas une copie persistante des lignes** ; sa définition est utilisée lorsque tu la consultes. Les vues indexées constituent un sujet différent et ne sont pas nécessaires ici.

```sql
CREATE OR ALTER VIEW dbo.v_ProduitsActifs
AS
SELECT Reference, Libelle, PrixCatalogue
FROM dbo.Produit
WHERE Actif = 1;
GO

SELECT Reference, Libelle, PrixCatalogue
FROM dbo.v_ProduitsActifs
ORDER BY Reference;
```

Dans SSMS, `GO` sépare les **lots** : ce n'est pas un mot-clé T-SQL envoyé au moteur. `CREATE VIEW` / `CREATE OR ALTER VIEW` doit commencer son lot ; place donc un `GO` avant la déclaration si d'autres instructions la précèdent. **Le `ORDER BY` final appartient au `SELECT` consommateur**, et pas à la définition de la vue. La présence de `TOP` dans une vue ne garantit pas non plus l'ordre du résultat final sans `ORDER BY` côté utilisateur.

`CREATE OR ALTER VIEW` (SQL Server moderne) permet d'installer ou de réviser une définition sans supprimer préalablement l'objet.

## 6. Construire une synthèse de commandes sans double comptage

Le rapport souhaite une ligne **par commande** avec le nom du client, le nombre de références et le montant historique. Notre vue s'appuiera sur `Commande`, `Client` et `LigneCommande`.

```sql
CREATE OR ALTER VIEW dbo.v_CommandesSynthese
AS
SELECT co.NumeroCommande,
       cl.Nom AS NomClient,
       co.Statut,
       COUNT(l.ProduitID) AS ReferencesDifferentes,
       COALESCE(SUM(l.Quantite * l.PrixUnitaire), 0) AS TotalHistorique
FROM dbo.Commande AS co
INNER JOIN dbo.Client AS cl ON cl.ClientID = co.ClientID
LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
GROUP BY co.NumeroCommande, cl.Nom, co.Statut;
GO

SELECT * FROM dbo.v_CommandesSynthese
WHERE NumeroCommande IN (N'COM-001', N'COM-002')
ORDER BY NumeroCommande;
```

**Pourquoi `LEFT JOIN` ?** Une commande brouillon, ou notre commande annulée du jalon 11, peut ne pas avoir de ligne. Une jointure interne l'effacerait du rapport. **Pourquoi `COUNT(l.ProduitID)` plutôt que `COUNT(*)` ?** Sur une commande sans ligne, la jointure externe produit quand même une ligne de résultat avec des champs enfant `NULL`. `COUNT(*)` donnerait 1 alors que `COUNT(l.ProduitID)` donne 0. **Pourquoi `COALESCE(SUM(...), 0)` ?** L'agrégation d'un groupe sans montants produit `NULL`, que l'on présente ici comme un montant zéro.

Cette vue ne fait pas disparaître la distinction entre `TotalHistorique` et chiffre d'affaires net : elle compte les montants des lignes sans tenir compte de remises, taxes, retours ou conditions de facturation. Le nom du résultat reste donc volontairement explicite.

## 7. Les vues ne remplacent ni les contraintes ni la sécurité

Une vue utile peut masquer des colonnes et stabiliser des rapports, mais elle ne remplace pas les clés étrangères, les contraintes de données, la gestion des droits ou les sauvegardes. Une modification de table peut invalider les vues dépendantes ; inspecter les dépendances avant d'alterner un schéma est une pratique professionnelle.

## 8. Atelier guidé : migrer et consulter

1. Exécute `40 - Essais ALTER TABLE sur Ex20.sql` après les scripts 31 et 32. Ce script prépare l'exemple `Ex20_Article` et ajoute la colonne de seuil ; les activités suivantes sont exécutées sur cette petite table.
2. Observe la présence de `StockAlerte` dans `sys.columns` et vérifie la valeur 5 dans les lignes de démonstration.
3. Crée ou remplace la vue d'exemple `dbo.v_ProduitsActifs`, puis teste les résultats en triant **à l'extérieur** de la vue.
4. Après avoir compris le mécanisme, réalise le **jalon 12**, qui ajoute un seuil d'alerte sur la vraie table `dbo.Produit` du laboratoire et installe `v_CommandesSynthese`.

## 9. Exercices progressifs
> [!question]- Atelier 20.1 — Inspecter le schéma avant migration
> **Mission.** Liste les colonnes et leur nullabilité de `dbo.Produit`. N’effectue aucune écriture.
>
> **Résultat et contrôles.** La requête permet de voir `PrixCatalogue`, `Actif`, `Reference` et les colonnes existantes sans les modifier.
>
> > [!tip]- Indice
> > Utilise `sys.columns`, `OBJECT_ID` et la colonne `is_nullable`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > SELECT name, is_nullable
> > FROM sys.columns
> > WHERE object_id = OBJECT_ID(N'dbo.Produit', N'U')
> > ORDER BY column_id;
> > ```
> >
> > La requête observe le schéma réel plutôt que de supposer qu’une migration précédente a été jouée. Elle sert de point de contrôle avant tout `ALTER TABLE`.

> [!question]- Atelier 20.2 — Vérifier les anciens enregistrements
> **Mission.** Après avoir exécuté le script `40`, affiche toutes les références de `Ex20_Article` et leur nouveau `StockAlerte`.
>
> **Résultat et contrôles.** Les trois articles de l’exemple sont présents, chacun avec un seuil initial de 5.
>
> > [!tip]- Indice
> > Le script `40` crée des lignes AVANT d’ajouter la colonne obligatoire avec valeur par défaut.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > SELECT Reference, StockAlerte
> > FROM dbo.Ex20_Article
> > ORDER BY Reference;
> > ```
> >
> > La migration a peuplé la nouvelle colonne pour les lignes déjà présentes. Un `SELECT` après l’ajout prouve ce point sans utiliser une hypothèse sur l’affichage SSMS.

> [!question]- Atelier 20.3 — Modifier une valeur après migration
> **Mission.** Fixe le seuil d’alerte de `EX20-ECR` à 8, puis relis seulement cette référence.
>
> **Résultat et contrôles.** Une ligne ciblée avec `StockAlerte` égal à 8 ; les deux autres valeurs restent 5.
>
> > [!tip]- Indice
> > Combine la mise à jour du chapitre 19 et la nouvelle colonne du chapitre 20.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > UPDATE dbo.Ex20_Article
> > SET StockAlerte = 8
> > WHERE Reference = N'EX20-ECR';
> > SELECT Reference, StockAlerte
> > FROM dbo.Ex20_Article
> > ORDER BY Reference;
> > ```
> >
> > `ALTER TABLE` a rendu la colonne utilisable par `UPDATE`. Ce test illustre la continuité entre évolution structurelle et manipulations de données ; le filtre empêche les autres seuils de changer.

> [!question]- Atelier 20.4 — Contrôler la contrainte
> **Mission.** Sans tenter d’écrire une valeur négative, vérifie la présence et l’état de la contrainte `CK_Ex20_StockAlerte`.
>
> **Résultat et contrôles.** Une contrainte porte ce nom ; sa valeur `is_disabled` vaut 0 et `is_not_trusted` vaut 0 sur le script correctement exécuté.
>
> > [!tip]- Indice
> > `sys.check_constraints` expose les contraintes et leurs états.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > SELECT name, is_disabled, is_not_trusted
> > FROM sys.check_constraints
> > WHERE parent_object_id = OBJECT_ID(N'dbo.Ex20_Article')
> >   AND name = N'CK_Ex20_StockAlerte';
> > ```
> >
> > La présence d’un `CHECK` ne dit pas tout : une contrainte désactivée ou non fiable ne fournit pas la même garantie. Le script `40` la crée avec `WITH CHECK`.

> [!question]- Atelier 20.5 — Créer une vue filtrée
> **Mission.** Définis `dbo.v_ProduitsActifs` sur les seules références actives de `dbo.Produit`.
>
> **Résultat et contrôles.** La vue peut être interrogée sans modifier la table. Les colonnes retournées sont `Reference`, `Libelle`, `PrixCatalogue`.
>
> > [!tip]- Indice
> > Le `CREATE OR ALTER VIEW` doit être au début de son lot ; utilise `GO`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > GO
> > CREATE OR ALTER VIEW dbo.v_ProduitsActifs
> > AS
> > SELECT Reference, Libelle, PrixCatalogue
> > FROM dbo.Produit
> > WHERE Actif = 1;
> > GO
> > SELECT Reference, Libelle, PrixCatalogue
> > FROM dbo.v_ProduitsActifs
> > ORDER BY Reference;
> > ```
> >
> > La vue encapsule un filtre stable. Le `ORDER BY` se trouve dans la requête qui interroge la vue : l’ordre d’affichage reste une décision du consommateur.

> [!question]- Atelier 20.6 — Comparer vue et table
> **Mission.** Compte les produits actifs dans la table puis dans `v_ProduitsActifs`.
>
> **Résultat et contrôles.** Les deux comptes sont identiques, à condition d’utiliser la même définition de `Actif` et de ne pas intercaler une modification.
>
> > [!tip]- Indice
> > Une vue ordinaire reflète les données de sa table source.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > SELECT COUNT(*) AS ActifsTable
> > FROM dbo.Produit WHERE Actif = 1;
> > SELECT COUNT(*) AS ActifsVue
> > FROM dbo.v_ProduitsActifs;
> > ```
> >
> > Ce test vérifie la logique de la vue, sans inventer un nombre absolu lorsque l’apprenant a ajouté des produits à son laboratoire.

> [!question]- Atelier 20.7 — Corriger un comptage de jointure externe
> **Mission.** Sur les commandes et leurs lignes, retourne une ligne par commande avec `COUNT(l.ProduitID)`.
>
> **Résultat et contrôles.** Une commande sans ligne donne zéro référence ; `COUNT(*)` aurait donné 1 pour cette même commande.
>
> > [!tip]- Indice
> > Une jointure externe conserve la ligne parent, même si les colonnes enfants sont `NULL`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > SELECT co.NumeroCommande, COUNT(l.ProduitID) AS NbReferences
> > FROM dbo.Commande AS co
> > LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
> > GROUP BY co.NumeroCommande
> > ORDER BY co.NumeroCommande;
> > ```
> >
> > `COUNT(l.ProduitID)` ignore les `NULL` créés par la jointure externe et mesure correctement le nombre de lignes enfant présentes.

> [!question]- Atelier 20.8 — Vérifier la synthèse métier
> **Mission.** Après le script `42`, consulte les deux commandes initiales dans `dbo.v_CommandesSynthese`.
>
> **Résultat et contrôles.** Sur le jeu initial conservé, `COM-001` représente deux références et 99,30 ; `COM-002` une référence et 149,00. D’autres commandes de test peuvent exister.
>
> > [!tip]- Indice
> > Filtre sur les numéros précis et trie après la lecture de la vue.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > SELECT NumeroCommande, ReferencesDifferentes, TotalHistorique
> > FROM dbo.v_CommandesSynthese
> > WHERE NumeroCommande IN (N'COM-001', N'COM-002')
> > ORDER BY NumeroCommande;
> > ```
> >
> > La vue calcule les montants historiques à partir des lignes. Ces valeurs sont déterminées par le jeu de test du chapitre 18, sous réserve qu’il n’ait pas été modifié depuis.

## 10. Points de vigilance pour la mise en production

Une migration doit être versionnée, testée sur une copie, précédée d'une sauvegarde et accompagnée d'un plan de retour arrière. Les modifications physiques peuvent verrouiller des ressources et dépendre du volume de données. Ici, les scripts ne constituent **pas** un outil de migration d'entreprise : ils visent seulement une instance de laboratoire autonome.

> [!tip] Recette du chapitre 20
> À la fin, vérifie trois choses : la colonne ajoutée est visible, la contrainte est active et vérifiée, la vue retourne bien une ligne par commande. Une validation de schéma ne se déduit pas du simple message « commande exécutée ».

**À réaliser ensuite :** [[Étape 12 - Ajouter des controles et une vue commerciale|jalon 12 — enrichir le modèle et publier une vue de synthèse]].

- [ ] **Chapitre 20 validé** : huit ateliers réalisés, ajout de colonne, contrainte et vues contrôlés. #suivi-sql-server-lbd

[[Chapitre 19 - Modifier et supprimer des données sans accident|← Chapitre 19]] · [[Étape 12 - Ajouter des controles et une vue commerciale|Jalon 12]] · [[01 - Tableau de bord|Progression]]
