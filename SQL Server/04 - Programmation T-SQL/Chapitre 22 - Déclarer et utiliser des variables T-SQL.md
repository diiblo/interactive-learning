---
title: "Chapitre 22 — Déclarer et utiliser des variables T-SQL"
type: chapitre
parcours: sql-server-lbd
partie: 4
ordre: 22
obligatoire: true
tags: [sql-server, t-sql, programmation, variables]
---

# Chapitre 22 — Déclarer et utiliser des variables T-SQL

> [!info] Navigation
> [[Chapitre 21 - Sécuriser les opérations avec les transactions|← Chapitre 21]] · [[00 - Sommaire de la programmation T-SQL|Sommaire de la partie 4]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 23 - Contrôler les traitements avec IF et WHILE|Chapitre 23 →]]

**Mission métier :** produire un rapport dont les paramètres peuvent être changés sans réécrire les filtres de chaque requête. Jusqu'ici, tu savais écrire une requête SQL qui affiche des données. Tu vas maintenant conserver une valeur temporaire dans une **variable locale**, l'utiliser dans plusieurs instructions et interpréter son résultat.

**Prérequis :** chapitres 02–08 (`SELECT`, `WHERE`, types, calculs, agrégats), 09 (jointures), 11 (`EXISTS`) et 16–18 (base laboratoire). `IF`, `WHILE` et les procédures stockées **ne sont pas requis** dans les ateliers de ce chapitre.

**Compétences :** déclarer des variables typées, initialiser avec `SET`, calculer et relire une valeur, récupérer un scalaire avec une sous-requête, comprendre `NULL`, comparer `SET` et `SELECT` pour l'affectation et respecter la portée d'un lot `GO`.

> [!warning] Préparer le laboratoire
> Exécute les scripts `31`, `32` puis `33` si la base n'a pas encore été préparée. Les exemples ci-dessous lisent `LBD_GestionCommerciale` **sans écriture**. Le prix historique de la ligne `COM-001` ne varie pas lorsque le tarif catalogue change ; nous nous appuyons donc sur la ligne de commande pour les calculs historiques. Si tu as volontairement modifié les données de référence, les tests chiffrés devront être ajustés.

## 1. Pourquoi une variable ?

Imagine un responsable qui veut filtrer le catalogue sur un prix plancher. Avec une valeur écrite en dur, il faut modifier la requête à chaque demande. Une variable introduit un **nom**, un **type** et une **valeur** que plusieurs expressions peuvent réutiliser :

```sql
USE [LBD_GestionCommerciale];
GO
DECLARE @PrixMinimum decimal(10,2);
SET @PrixMinimum = 20.00;

SELECT Reference, Libelle, PrixCatalogue
FROM dbo.Produit
WHERE PrixCatalogue >= @PrixMinimum
ORDER BY PrixCatalogue, Reference;
```

La convention du préfixe `@` désigne une variable locale ou un paramètre. `DECLARE` crée le nom ; `SET` lui attribue une valeur ; le `WHERE` compare chaque ligne à cette valeur. Avec le jeu initial, `CLAV-001` et `ECR-003` dépassent le seuil de 20,00, contrairement à `SOUR-002` (19,50).

### Ne pas confondre les rôles

| Élément | Sens | Exemple |
|---|---|---|
| `DECLARE` | Réserver un nom et fixer son type | `DECLARE @Seuil decimal(10,2);` |
| `SET` | Affecter une expression à la variable | `SET @Seuil = 20.00;` |
| `SELECT @Seuil AS ...` | Afficher sa valeur | Une ligne, une colonne |
| `WHERE PrixCatalogue >= @Seuil` | Réutiliser la variable dans un filtre | Comparaison ligne par ligne |

Le type compte : une quantité est généralement un `int`, un prix un `decimal` plutôt qu'un `float` pour éviter les approximations binaires, une date un `date` et un libellé Unicode un `nvarchar` avec la notation `N'...'`.

## 2. Initialisation, réaffectation et `NULL`

Une variable déclarée sans affectation vaut **`NULL`**, c'est-à-dire une valeur inconnue ou absente. Elle ne vaut pas automatiquement zéro.

```sql
DECLARE @Quantite int;
SELECT @Quantite AS AvantInitialisation; -- NULL
SET @Quantite = 2;
SET @Quantite = @Quantite + 3;
SELECT @Quantite AS ApresCalcul; -- 5
```

Ici, la deuxième affectation emploie l'ancienne valeur. Elle ne serait pas valide pour faire un calcul utile si `@Quantite` était encore `NULL`, car `NULL + 3` donne `NULL`. Pour remplacer une absence par zéro dans un calcul, `COALESCE(@Quantite, 0)` est une fonction déjà étudiée au chapitre 07.

On peut déclarer et initialiser immédiatement :

```sql
DECLARE @Reference nvarchar(30) = N'CLAV-001';
DECLARE @Remise decimal(5,2) = 0.10;
SELECT @Reference AS ReferenceProduit, @Remise AS Remise;
```

Cette écriture est pratique quand la valeur est déjà connue au début du traitement. Le type `decimal(5,2)` permet de représenter ici une fraction de remise, et non un pourcentage entier.

## 3. Remplir une variable à partir d'une requête

Une variable peut recevoir **une seule valeur calculée à partir de données** :

```sql
DECLARE @TotalHistorique decimal(12,2);
SET @TotalHistorique = (
    SELECT SUM(l.Quantite * l.PrixUnitaire)
    FROM dbo.Commande AS co
    INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
    WHERE co.NumeroCommande = N'COM-001'
);
SELECT @TotalHistorique AS TotalHistorique; -- 99.30 sur le jeu fourni
```

La sous-requête est scalaire : elle produit une **seule cellule**. Ici `SUM` agrège les deux lignes de la commande. En revanche, si une sous-requête dans `SET` renvoie plusieurs lignes, SQL Server signale une erreur. Lorsqu'on veut une valeur déterministe, il faut prouver l'unicité par une contrainte ou utiliser un agrégat approprié.

Tu peux aussi effectuer une affectation avec `SELECT @Variable = expression FROM ...`, mais cette variante comporte deux pièges importants :

```sql
DECLARE @Libelle nvarchar(120) = N'Ancien libellé';
SELECT @Libelle = Libelle
FROM dbo.Produit
WHERE Reference = N'REF-INEXISTANTE';
SELECT @Libelle AS AvecSelect; -- ancien libellé conservé

SET @Libelle = (
    SELECT Libelle
    FROM dbo.Produit
    WHERE Reference = N'REF-INEXISTANTE'
);
SELECT @Libelle AS AvecSet; -- NULL
```

Un `SELECT` d'affectation qui ne rencontre **aucune ligne** laisse la variable inchangée ; une sous-requête scalaire vide utilisée par `SET` produit `NULL`. Si `SELECT @Libelle = Libelle` parcourt **plusieurs lignes**, la valeur finalement obtenue peut dépendre de leur traitement : ce n'est pas une technique pour sélectionner « la première ligne ». Préfère `SET` avec une sous-requête prouvée scalaire.

## 4. Gérer la portée avec `GO`

Une variable n'existe que dans **le lot où elle est déclarée**, du `DECLARE` à la fin de ce lot. `GO` n'est pas une instruction T-SQL envoyée au moteur : c'est un séparateur de lots reconnu notamment par SSMS et `sqlcmd`.

```sql
USE [LBD_GestionCommerciale];
GO
DECLARE @Reference nvarchar(30) = N'CLAV-001';
SELECT @Reference AS AvantFinDuLot;
GO
-- Ici, @Reference n'existe plus. La déclaration ci-dessus appartient
-- au lot précédent. Il faut déclarer une nouvelle variable pour poursuivre.
DECLARE @Reference nvarchar(30) = N'SOUR-002';
SELECT @Reference AS DansUnNouveauLot;
```

Si tu exécutes une sélection de texte isolée dans SSMS, les variables déclarées **en dehors de cette sélection** peuvent aussi être absentes. Exécute la déclaration et son utilisation dans le même lot. Cette règle sera indispensable pour `CREATE OR ALTER PROCEDURE` au chapitre 24.

## 5. Paramétrer un rapport métier, sans changer les tables

Le filtre peut combiner plusieurs paramètres :

```sql
DECLARE @MontantMinimum decimal(12,2) = 50.00;
DECLARE @Numero nvarchar(30) = N'COM-001';

SELECT co.NumeroCommande,
       SUM(l.Quantite * l.PrixUnitaire) AS TotalHistorique
FROM dbo.Commande AS co
INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
WHERE co.NumeroCommande = @Numero
GROUP BY co.NumeroCommande
HAVING SUM(l.Quantite * l.PrixUnitaire) >= @MontantMinimum;
```

Observe les deux emplacements : `WHERE` filtre les **lignes sources** avant le regroupement, tandis que `HAVING` filtre le **montant agrégé** après le regroupement. Les variables ne remplacent pas les règles du SQL relationnel ; elles fournissent seulement des valeurs au traitement.

## 6. Exercices guidés : méthode de vérification

Pour chaque essai, note les paramètres choisis, la requête, les colonnes attendues, puis effectue un test avec une autre valeur. Évite de confondre la valeur d'une variable avec le contenu durable d'une table : **aucun exercice de ce chapitre ne modifie une ligne**.

Tu peux ouvrir le script `46 - Variables et rapports parametres.sql` pour revoir les démonstrations exécutables, puis `47 - Fil rouge criteres parametres.sql` après le jalon 14. La suite montrera **comment choisir des instructions selon la valeur des variables**, avec `IF`.

## 7. Ateliers progressifs
> [!question]- Atelier 22.1 — Déclarer et calculer un total
> **Mission.** Déclare deux prix décimaux, 39,90 et 19,50 ; affiche leur somme dans la colonne `TotalDeuxArticles`.
>
> **Résultat et contrôles.** Une seule ligne ; `TotalDeuxArticles` vaut 59,40. Il n’y a ni `INSERT` ni modification de prix.
>
> > [!tip]- Indice
> > Nomme les variables et emploie `SET` avant l’addition.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > DECLARE @Clavier decimal(10,2) = 39.90;
> > DECLARE @Souris decimal(10,2);
> > SET @Souris = 19.50;
> > SELECT @Clavier + @Souris AS TotalDeuxArticles;
> > ```
> >
> > Le résultat dépend uniquement des deux variables : 39,90 + 19,50 produit 59,40. Deux `decimal` garantissent ici un calcul centime par centime.

> [!question]- Atelier 22.2 — Modifier une variable sans modifier une table
> **Mission.** Déclare une quantité initiale de deux articles puis ajoute trois unités. Affiche l’état initial et l’état final.
>
> **Résultat et contrôles.** Deux colonnes `QuantiteAvant` et `QuantiteApres`, respectivement 2 et 5. Les tables restent identiques.
>
> > [!tip]- Indice
> > Sauvegarde la valeur avant de réaffecter la variable.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > DECLARE @Quantite int = 2;
> > DECLARE @Avant int = @Quantite;
> > SET @Quantite = @Quantite + 3;
> > SELECT @Avant AS QuantiteAvant, @Quantite AS QuantiteApres;
> > ```
> >
> > La variable `@Avant` mémorise la première valeur. `SET` modifie seulement `@Quantite` ; aucun `UPDATE` sur une table n’a lieu.

> [!question]- Atelier 22.3 — Filtrer le catalogue par un seuil paramétrable
> **Mission.** Affiche les références et prix des produits du laboratoire à au moins 20,00, puis relance avec 150,00.
>
> **Résultat et contrôles.** Sur un jeu initial non modifié : avec 20,00, deux références (`CLAV-001`, `ECR-003`) ; avec 150,00, aucune. Trie le résultat.
>
> > [!tip]- Indice
> > Change seulement la valeur de `@Seuil` entre les deux exécutions ; `WHERE` reste identique.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > DECLARE @Seuil decimal(10,2) = 20.00;
> > SELECT Reference, PrixCatalogue
> > FROM dbo.Produit
> > WHERE PrixCatalogue >= @Seuil
> > ORDER BY Reference;
> > -- Pour le second essai : SET @Seuil = 150.00 ; puis relancer SELECT.
> > SET @Seuil = 150.00;
> > SELECT Reference, PrixCatalogue
> > FROM dbo.Produit
> > WHERE PrixCatalogue >= @Seuil
> > ORDER BY Reference;
> > ```
> >
> > Le même filtre fonctionne pour deux besoins : la variable est une valeur d’entrée. Le second jeu donne zéro ligne car le prix le plus élevé du jeu fourni est 149,00.

> [!question]- Atelier 22.4 — Récupérer un prix avec SET
> **Mission.** À partir de `CLAV-001`, récupère le prix catalogue dans une variable décimale, puis affiche référence et prix.
>
> **Résultat et contrôles.** Sur le jeu de référence, une ligne : `CLAV-001`, 39,90. La requête scalaire est garantie par la contrainte `UNIQUE` sur `Reference`.
>
> > [!tip]- Indice
> > La forme `SET @Prix = (SELECT ... WHERE Reference = @Reference)` renvoie une seule valeur.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > DECLARE @Reference nvarchar(30) = N'CLAV-001';
> > DECLARE @Prix decimal(10,2);
> > SET @Prix = (
> >     SELECT PrixCatalogue FROM dbo.Produit
> >     WHERE Reference = @Reference
> > );
> > SELECT @Reference AS ReferenceProduit, @Prix AS Prix;
> > ```
> >
> > La contrainte `UQ_Produit_Reference` empêche plusieurs produits de partager la référence. `SET` peut donc utiliser cette sous-requête sans provoquer d’erreur « plusieurs valeurs ».

> [!question]- Atelier 22.5 — Calculer un total historique
> **Mission.** Stocke dans une variable le montant de `COM-001`, calculé à partir des lignes de commande, puis affiche-le.
>
> **Résultat et contrôles.** Le jeu de démonstration initial produit 99,30 : deux claviers à 39,90 et une souris à 19,50. Le prix catalogue courant ne sert pas au calcul.
>
> > [!tip]- Indice
> > Réutilise `SUM(l.Quantite * l.PrixUnitaire)` et le filtre sur `NumeroCommande`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > DECLARE @Numero nvarchar(30) = N'COM-001';
> > DECLARE @Montant decimal(12,2);
> > SET @Montant = (
> >     SELECT SUM(l.Quantite * l.PrixUnitaire)
> >     FROM dbo.Commande AS co
> >     INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
> >     WHERE co.NumeroCommande = @Numero
> > );
> > SELECT @Numero AS Commande, @Montant AS TotalHistorique;
> > ```
> >
> > Le montant historique est enregistré sur chaque ligne. `SUM` agrège ces lignes ; il ne lit jamais `PrixCatalogue`, qui peut avoir évolué.

> [!question]- Atelier 22.6 — Traiter proprement une référence absente
> **Mission.** Recherche le libellé d’une référence inexistante. Affiche une mention lisible au lieu de `NULL`, sans inventer un produit.
>
> **Résultat et contrôles.** Une ligne avec `Produit introuvable`. La requête `SELECT` de sortie produit une ligne même si la recherche produit zéro ligne.
>
> > [!tip]- Indice
> > `SET` avec sous-requête scalaire vide laisse `NULL`, puis `COALESCE` remplace l’absence à l’affichage.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > DECLARE @Libelle nvarchar(120);
> > SET @Libelle = (
> >     SELECT Libelle FROM dbo.Produit
> >     WHERE Reference = N'REF-ABSENTE-22'
> > );
> > SELECT COALESCE(@Libelle, N'Produit introuvable') AS Resultat;
> > ```
> >
> > Une absence de ligne est représentée par `NULL` dans la variable. `COALESCE` ne crée pas la référence : il fournit seulement un texte de présentation.

> [!question]- Atelier 22.7 — Distinguer deux formes d’affectation
> **Mission.** Teste `SELECT @Texte = Libelle FROM ...` puis `SET @Texte = (SELECT...)` avec une référence absente. Explique la différence.
>
> **Résultat et contrôles.** Le `SELECT` d’affectation conserve `Initial`, le `SET` de sous-requête scalaire remet la variable à `NULL`.
>
> > [!tip]- Indice
> > Il faut préalablement initialiser `@Texte` pour voir la différence.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > DECLARE @Texte nvarchar(120) = N'Initial';
> > SELECT @Texte = Libelle FROM dbo.Produit
> > WHERE Reference = N'REF-ABSENTE-22';
> > SELECT @Texte AS ApresAffectationSelect;
> > SET @Texte = (SELECT Libelle FROM dbo.Produit
> >               WHERE Reference = N'REF-ABSENTE-22');
> > SELECT @Texte AS ApresAffectationSet;
> > ```
> >
> > L’absence de ligne signifie « aucune affectation » pour `SELECT @Texte = ...`. Une sous-requête scalaire vide vaut `NULL`, donc `SET` affecte explicitement cette valeur.

> [!question]- Atelier 22.8 — Comprendre la portée des lots
> **Mission.** Construis deux lots séparés par `GO` : dans chacun, déclare une variable `@Filtre` et affiche sa valeur. Explique pourquoi il faut la redéclarer.
>
> **Résultat et contrôles.** Deux résultats successifs : `COM-001`, puis `COM-002`. Aucun message de variable non déclarée.
>
> > [!tip]- Indice
> > Un `GO` clôt le lot courant ; après ce séparateur, réutilise `DECLARE`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > GO
> > DECLARE @Filtre nvarchar(30) = N'COM-001';
> > SELECT @Filtre AS PremierLot;
> > GO
> > DECLARE @Filtre nvarchar(30) = N'COM-002';
> > SELECT @Filtre AS DeuxiemeLot;
> > GO
> > ```
> >
> > La même étiquette de variable peut être déclarée dans deux lots distincts. Si tu ôtes le second `DECLARE`, le second lot échoue car la variable du premier a cessé d’exister.

## 8. Autoévaluation avant le chapitre suivant

- Sais-tu expliquer pourquoi `@Prix` n'est pas une colonne de la table ?
- Pourquoi une variable nouvellement déclarée peut-elle donner `NULL` ?
- Dans quel cas l'affectation par `SELECT` laisse-t-elle l'ancienne valeur ?
- Pourquoi les exemples prévoient-ils un `GO` **avant** le `DECLARE`, plutôt qu'entre la déclaration et l'affichage ?
- Peux-tu montrer sur `COM-001` pourquoi le total historique n'utilise pas `PrixCatalogue` ?

**Ressource de vérification :** [Microsoft Learn — Variables Transact-SQL](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/variables-transact-sql?view=sql-server-ver17) et [affectation par SELECT](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/select-local-variable-transact-sql?view=sql-server-ver17).

**À pratiquer ensuite :** [[Étape 14 - Parametrer les rapports commerciaux|jalon 14]] (après ce chapitre), puis [[Chapitre 23 - Contrôler les traitements avec IF et WHILE|chapitre 23]].

- [ ] **Chapitre 22 validé** : huit ateliers réalisés, valeurs contrôlées et différence `SET` / `SELECT` expliquée. #suivi-sql-server-lbd

[[00 - Sommaire de la programmation T-SQL|Sommaire]] · [[Étape 14 - Parametrer les rapports commerciaux|Jalon 14]] · [[01 - Tableau de bord|Progression]]
