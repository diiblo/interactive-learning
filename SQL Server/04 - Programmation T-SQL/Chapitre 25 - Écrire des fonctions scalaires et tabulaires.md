---
title: "Chapitre 25 — Écrire des fonctions scalaires et tabulaires"
type: chapitre
parcours: sql-server-lbd
partie: 4
ordre: 25
obligatoire: true
tags: [sql-server, t-sql, programmation, fonctions]
---

# Chapitre 25 — Écrire des fonctions scalaires et tabulaires

> [!info] Navigation
> [[Chapitre 24 - Créer et exécuter des procédures stockées|← Chapitre 24]] · [[00 - Sommaire de la programmation T-SQL|Sommaire partie 4]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 26 - Gérer les erreurs et fiabiliser les transactions|Chapitre suivant →]]

**Mission métier :** la gestion commerciale veut réutiliser ses règles de calcul sans recopier les mêmes jointures dans tous ses rapports. Nous allons construire des fonctions **de lecture et de calcul**, puis vérifier leurs limites.

**Prérequis :** chapitres 08 (agrégats), 09 (jointures), 17–18 (structure et données de laboratoire), 22 (variables), 24 (procédures). Les exercices n’utilisent ni `TRY...CATCH`, ni triggers, ni SQL dynamique.

**Objectifs :** distinguer fonction scalaire et fonction table, créer une fonction avec `CREATE OR ALTER`, appeler ses résultats dans `SELECT` et `FROM`, tester `NULL`, et choisir entre UDF et procédure.

## 1. Du traitement ponctuel au calcul réutilisable

Au chapitre 24, une **procédure stockée** répondait à une commande exécutée par `EXEC`. Une **fonction définie par l'utilisateur**, souvent nommée *UDF* (user-defined function), se comporte autrement : elle **renvoie une valeur ou une table** et peut être appelée directement au sein d'une requête SQL. C'est utile lorsqu'une règle se répète dans plusieurs rapports : calculer un montant de ligne ou exposer la liste des lignes d'une commande.

| Objet | Invocation | Résultat | Écritures sur des tables métier |
|---|---|---|---|
| Procédure stockée | `EXEC dbo.usp_...` | Une ou plusieurs grilles, sorties `OUTPUT`, code `RETURN` | Possibles suivant le corps et les permissions |
| Fonction scalaire | `SELECT dbo.ufn_...(...)` | **Une** valeur par appel | Interdites dans une UDF T-SQL |
| Fonction table *inline* | `SELECT ... FROM dbo.ufn_...(...)` | Une table issue d'un seul `SELECT` | Interdites |
| Fonction table multi-instructions | `RETURNS @Result TABLE ...` | Une table construite dans une variable interne | Interdites sur les tables persistantes |

> [!warning] Préparation du laboratoire
> Exécute dans cet ordre les scripts `31`, `32` et `33` pour retrouver `dbo.Client`, `dbo.Produit`, `dbo.Commande` et `dbo.LigneCommande`. Le script **55** installe les fonctions réservées au chapitre. Dans ce cours, `CREATE OR ALTER FUNCTION` modifie les **objets de code** dans `LBD_GestionCommerciale`, mais ne modifie pas les données. Ne copie jamais le `USE` sur `AdventureWorks2025`.

## 2. Première fonction scalaire : montant d'une ligne

```sql
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER FUNCTION dbo.ufn_LBD_C25_TotalLigne
(
    @Quantite int,
    @PrixUnitaire decimal(10,2)
)
RETURNS decimal(19,2)
AS
BEGIN
    DECLARE @Total decimal(19,2);
    SET @Total = CONVERT(decimal(19,2), @Quantite * @PrixUnitaire);
    RETURN @Total;
END;
GO
SELECT dbo.ufn_LBD_C25_TotalLigne(2, 39.90) AS TotalLigne;
```

Le nom de l'objet contient le schéma `dbo` ; les paramètres sont **entrants** ; `RETURNS decimal(19,2)` définit le type retourné. Contrairement à une procédure, on emploie `RETURN` pour **la valeur calculée**, et non pour un code d'état. L'appel avec deux unités à `39,90` renvoie `79,80`. Dans SSMS, le séparateur décimal du nombre SQL reste le **point**.

Le premier `GO` isole `CREATE OR ALTER FUNCTION` dans son lot ; le deuxième permet de passer à l'appel. Si un argument est `NULL`, le produit est `NULL`. Nous ne devons donc pas inventer une somme de zéro : dans les commandes commerciales, une quantité inconnue n'est pas équivalente à zéro unité.

### Fonctions et validation de paramètres

Une fonction scalaire peut contenir `IF` et des variables, mais il faut distinguer **règle métier** et **contrainte sur les données**. Le contrôle d'une quantité positive appartient d'abord à la contrainte `CHECK` de `dbo.LigneCommande`. Une fonction de calcul doit être simple, précise et indépendante des effets de bord. Dans les exercices, nous testerons explicitement les arguments nuls et négatifs pour expliquer le contrat voulu.

## 3. Réemployer la fonction dans une requête

```sql
SELECT co.NumeroCommande,
       p.Reference,
       l.Quantite,
       l.PrixUnitaire,
       dbo.ufn_LBD_C25_TotalLigne(l.Quantite, l.PrixUnitaire) AS MontantLigne
FROM dbo.Commande AS co
JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
JOIN dbo.Produit AS p ON p.ProduitID = l.ProduitID
WHERE co.NumeroCommande = N'COM-001'
ORDER BY p.Reference;
```

La fonction n'a **pas** créé de nouvelle table. Elle calcule une colonne pour chaque ligne retournée. Sur le jeu initial, les références `CLAV-001` et `SOUR-002` donnent `79,80` et `19,50`. Le montant agrégé de la commande reste la somme de ses **prix historiques de lignes**, jamais le prix catalogue courant du produit.

> [!important] Performance
> N'ajoute pas automatiquement une fonction scalaire à toutes les requêtes complexes. Suivant sa définition, la version de SQL Server et son plan d'exécution, une UDF scalaire peut rendre une requête plus coûteuse. SQL Server peut intégrer (*inliner*) certaines fonctions scalaires, **mais ce n'est pas garanti**. Pour un calcul trivial utilisé une seule fois, l'expression directe `l.Quantite * l.PrixUnitaire` est souvent plus lisible.

## 4. Fonction table inline : un filtre réutilisable

```sql
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER FUNCTION dbo.ufn_LBD_C25_LignesCommande
(
    @Numero nvarchar(30)
)
RETURNS TABLE
AS
RETURN
(
    SELECT co.NumeroCommande, p.Reference, p.Libelle,
           l.Quantite, l.PrixUnitaire,
           l.Quantite * l.PrixUnitaire AS MontantHistorique
    FROM dbo.Commande AS co
    INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
    INNER JOIN dbo.Produit AS p ON p.ProduitID = l.ProduitID
    WHERE co.NumeroCommande = @Numero
);
GO
SELECT *
FROM dbo.ufn_LBD_C25_LignesCommande(N'COM-001')
ORDER BY Reference;
```

`RETURNS TABLE AS RETURN (SELECT ...)` définit une **fonction table inline** : SQL Server transforme le résultat du `SELECT` en table consultable. À la différence d'une procédure, elle s'utilise dans un `FROM` et peut être associée à d'autres opérateurs. `ORDER BY` n'est **pas** dans le corps de la fonction, car l'ordre ne fait pas partie d'une relation : c'est la requête **appelante** qui choisit l'ordre d'affichage.

Pour `COM-001`, le résultat initial contient deux lignes ; pour `COM-002`, une ligne ; pour un numéro absent, une table **vide**. La fonction ne retourne pas un `RETURN 1` pour signaler un numéro inconnu : cela reviendrait à confondre son contrat tabulaire et le code d'état d'une procédure.

## 5. Agréger une fonction table et explorer les détails

```sql
SELECT NumeroCommande,
       COUNT(*) AS NombreReferences,
       SUM(MontantHistorique) AS Montant
FROM dbo.ufn_LBD_C25_LignesCommande(N'COM-001')
GROUP BY NumeroCommande;
```

Les deux lignes de `COM-001` se regroupent en une seule avec un montant initial de `99,30`. Pour un numéro absent, **aucune ligne** ne sort de cette requête : ne confonds pas « table vide » avec « une ligne de montant zéro ». Si l'on souhaite toujours une ligne, il faut une autre structure de requête, par exemple agréger sans `GROUP BY` puis gérer le résultat nul.

## 6. Fonction table multi-instructions : comprendre, sans en abuser

```sql
USE [LBD_GestionCommerciale];
GO
CREATE OR ALTER FUNCTION dbo.ufn_LBD_C25_CommandesParStatut
(
    @Statut nvarchar(20)
)
RETURNS @Result TABLE
(
    NumeroCommande nvarchar(30) NOT NULL,
    DateCommande date NOT NULL
)
AS
BEGIN
    INSERT INTO @Result (NumeroCommande, DateCommande)
    SELECT NumeroCommande, DateCommande
    FROM dbo.Commande
    WHERE Statut = @Statut;
    RETURN;
END;
GO
SELECT * FROM dbo.ufn_LBD_C25_CommandesParStatut(N'Confirmee');
```

Ici, **seule** la variable-table locale `@Result` reçoit des lignes. Ce n'est pas un `INSERT` dans `dbo.Commande`. La forme multi-instructions est utile pour illustrer le contrat `RETURNS @Result TABLE`, mais privilégie une version inline lorsqu'un seul `SELECT` suffit : elle laisse généralement plus de liberté à l'optimiseur.

## 7. Restrictions et choix de conception

Une UDF T-SQL ne doit pas effectuer de modifications permanentes de tables, déclencher une transaction autonome, ni exécuter du SQL dynamique avec `EXEC` ou `sp_executesql`. `TRY...CATCH` n'est pas autorisé dans le corps d'une UDF T-SQL. Ce sont des responsabilités à placer dans une procédure stockée (chapitre 24) ou à traiter dans le code appelant. Le chapitre 26 expliquera la gestion transactionnelle des erreurs.

**Questions de conception :** veut-on une valeur calculée dans un `SELECT` ? Une fonction scalaire est envisageable. Veut-on exposer une relation filtrable et réutilisable ? Préférer une fonction table inline. Veut-on enregistrer une commande avec contrôles et transaction ? Une procédure, pas une fonction.

**Source technique :** [Fonctions définies par l'utilisateur — Microsoft Learn](https://learn.microsoft.com/fr-fr/sql/relational-databases/user-defined-functions/user-defined-functions?view=sql-server-ver17).

## Ateliers d’application

### Atelier 1 — Calculer une ligne à la main

> [!question]- Atelier 1 — Calculer une ligne à la main
> Appelle la fonction scalaire sur trois souris au prix historique de 19,50. N’interroge aucune table.

**Résultat attendu :** Une ligne, une colonne `Montant`, valeur 58,50.

> [!tip]- Indice pour l'atelier 1
> Passe d’abord quantité puis prix ; le type du second argument est décimal.

> [!success]- Corrigé expliqué — Atelier 1
> ```sql
> SELECT dbo.ufn_LBD_C25_TotalLigne(3, CAST(19.50 AS decimal(10,2))) AS Montant;
> ```
>
> **Pourquoi :** Trois unités multipliées par 19,50 produisent 58,50 ; le nom de colonne facilite la lecture du résultat.

### Atelier 2 — Vérifier la propagation de NULL

> [!question]- Atelier 2 — Vérifier la propagation de NULL
> Appelle la même fonction avec une quantité inconnue (`NULL`). Explique pourquoi zéro serait une mauvaise réponse automatique.

**Résultat attendu :** Une ligne avec `MontantInconnu` à NULL.

> [!tip]- Indice pour l'atelier 2
> Un produit numérique avec NULL vaut NULL en SQL.

> [!success]- Corrigé expliqué — Atelier 2
> ```sql
> SELECT dbo.ufn_LBD_C25_TotalLigne(NULL, CAST(39.90 AS decimal(10,2))) AS MontantInconnu;
> ```
>
> **Pourquoi :** La valeur calculée est inconnue : `NULL` ne signifie ni gratuit ni quantité égale à zéro.

### Atelier 3 — Afficher les totaux historiques de COM-001

> [!question]- Atelier 3 — Afficher les totaux historiques de COM-001
> Associe les commandes à leurs lignes et affiche la référence du produit et le total de chaque ligne via la fonction scalaire.

**Résultat attendu :** Jeu initial : CLAV-001 = 79,80 ; SOUR-002 = 19,50.

> [!tip]- Indice pour l'atelier 3
> Relie Commande → LigneCommande → Produit et utilise `l.PrixUnitaire`.

> [!success]- Corrigé expliqué — Atelier 3
> ```sql
> SELECT p.Reference, dbo.ufn_LBD_C25_TotalLigne(l.Quantite, l.PrixUnitaire) AS TotalLigne
> FROM dbo.Commande AS co
> JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
> JOIN dbo.Produit AS p ON p.ProduitID = l.ProduitID
> WHERE co.NumeroCommande = N'COM-001'
> ORDER BY p.Reference;
> ```
>
> **Pourquoi :** La commande possède deux références ; utiliser le prix de `Produit` trahirait l’historique des achats.

### Atelier 4 — Appeler une fonction table inline

> [!question]- Atelier 4 — Appeler une fonction table inline
> Extrais les lignes de COM-002 avec la fonction table et trie les références dans la requête appelante.

**Résultat attendu :** Jeu initial : ECR-003, quantité 1, montant 149,00.

> [!tip]- Indice pour l'atelier 4
> La fonction se place dans `FROM` et non après `EXEC`.

> [!success]- Corrigé expliqué — Atelier 4
> ```sql
> SELECT Reference, Quantite, MontantHistorique
> FROM dbo.ufn_LBD_C25_LignesCommande(N'COM-002')
> ORDER BY Reference;
> ```
>
> **Pourquoi :** La table renvoyée contient ici une ligne pour ECR-003 ; `ORDER BY` fixe l’ordre seulement pour cet appel.

### Atelier 5 — Commande inconnue

> [!question]- Atelier 5 — Commande inconnue
> Appelle la fonction table avec `COM-INCONNUE-25`. Vérifie ce qui apparaît dans la grille et indique la différence avec le `RETURN` d’une procédure.

**Résultat attendu :** Zéro ligne et aucune écriture.

> [!tip]- Indice pour l'atelier 5
> Un `WHERE` sans correspondance produit zéro ligne.

> [!success]- Corrigé expliqué — Atelier 5
> ```sql
> SELECT NumeroCommande, Reference, MontantHistorique
> FROM dbo.ufn_LBD_C25_LignesCommande(N'COM-INCONNUE-25');
> ```
>
> **Pourquoi :** Une fonction table n’envoie pas un code entier pour l’absence d’un numéro ; elle retourne une relation vide.

### Atelier 6 — Compter les références de COM-001

> [!question]- Atelier 6 — Compter les références de COM-001
> À partir de la fonction table, compte les références distinctes et calcule le montant historique total, sans recoder les jointures.

**Résultat attendu :** Une ligne : 2 références, 99,30.

> [!tip]- Indice pour l'atelier 6
> Sans `GROUP BY`, l’agrégation retourne une ligne même si l’entrée est vide.

> [!success]- Corrigé expliqué — Atelier 6
> ```sql
> SELECT COUNT(*) AS NombreReferences,
>        COALESCE(SUM(MontantHistorique), 0) AS Montant
> FROM dbo.ufn_LBD_C25_LignesCommande(N'COM-001');
> ```
>
> **Pourquoi :** La fonction centralise le détail ; `COUNT(*)` vaut 2 et la somme 99,30 sur la base initiale.

### Atelier 7 — Explorer la fonction multi-instructions

> [!question]- Atelier 7 — Explorer la fonction multi-instructions
> Lis les commandes confirmées via `dbo.ufn_LBD_C25_CommandesParStatut`, puis trie par numéro. Ne modifie pas les commandes.

**Résultat attendu :** Toutes les lignes affichées proviennent de commandes au statut Confirmee.

> [!tip]- Indice pour l'atelier 7
> La fonction renvoie `@Result` local ; la consultation externe reste un `SELECT`.

> [!success]- Corrigé expliqué — Atelier 7
> ```sql
> SELECT NumeroCommande, DateCommande
> FROM dbo.ufn_LBD_C25_CommandesParStatut(N'Confirmee')
> ORDER BY NumeroCommande;
> ```
>
> **Pourquoi :** L’appel filtre le statut dans la fonction et la requête appelante trie. D’autres jalons peuvent avoir ajouté des commandes : n’impose pas un nombre global constant.

### Atelier 8 — Comparer le coût de conception

> [!question]- Atelier 8 — Comparer le coût de conception
> Écris une requête qui donne le total de COM-001 **sans** UDF, et compare le sens du code avec l’exercice 6.

**Résultat attendu :** Jeu initial : 99,30, comme l’exercice 6.

> [!tip]- Indice pour l'atelier 8
> L’expression directe correspond au calcul de la fonction.

> [!success]- Corrigé expliqué — Atelier 8
> ```sql
> SELECT COALESCE(SUM(l.Quantite * l.PrixUnitaire), 0) AS MontantDirect
> FROM dbo.Commande AS co
> JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
> WHERE co.NumeroCommande = N'COM-001';
> ```
>
> **Pourquoi :** Pour un simple agrégat, la version directe est concise ; une UDF apporte surtout un contrat réutilisable, pas une promesse de rapidité.

## Fil rouge et synthèse

Après ce chapitre, réalise [[Étape 17 - Réutiliser les calculs de commandes|le jalon 17]] : créer une fonction table de détail commercial puis contrôler deux commandes et une commande absente. Le laboratoire correspondant est le script **56**.

**Avant de continuer**, tu dois savoir expliquer pourquoi une UDF ne remplace pas une procédure transactionnelle et pourquoi la fonction inline ne doit pas promettre un ordre de lignes. Le [[Chapitre 26 - Gérer les erreurs et fiabiliser les transactions|chapitre 26]] introduira la gestion des erreurs.

- [ ] **Chapitre 25 validé** : leçons comprises, ateliers exécutés dans le laboratoire et cas limites vérifiés. #suivi-sql-server-lbd

[[00 - Sommaire de la programmation T-SQL|Sommaire de partie]] · [[01 - Tableau de bord|Progression]]
