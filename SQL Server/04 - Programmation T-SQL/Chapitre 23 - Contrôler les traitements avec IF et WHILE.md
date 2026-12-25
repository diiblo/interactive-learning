---
title: "Chapitre 23 — Contrôler les traitements avec IF et WHILE"
type: chapitre
parcours: sql-server-lbd
partie: 4
ordre: 23
obligatoire: true
tags: [sql-server, t-sql, programmation, controle-flux]
---

# Chapitre 23 — Contrôler les traitements avec IF et WHILE

> [!info] Navigation
> [[Chapitre 22 - Déclarer et utiliser des variables T-SQL|← Chapitre 22]] · [[00 - Sommaire de la programmation T-SQL|Sommaire de la partie 4]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 24 - Créer et exécuter des procédures stockées|Chapitre 24 →]]

**Mission métier :** décider si une commande est suffisamment importante pour un traitement particulier, prévenir quand une référence est absente et répéter un calcul contrôlé. Le SQL relationnel décrit souvent **quel ensemble de lignes** nous voulons ; les instructions de contrôle de flux permettent aussi de décider **quelle instruction exécuter ensuite**.

**Prérequis :** chapitre 22 (variables), 05 (logique `AND`/`OR`/`NOT`), 08 (agrégats), 11 (`EXISTS`) et 21 (transactions). Aucune procédure stockée, fonction utilisateur ou requête dynamique n'est nécessaire.

**Compétences :** distinguer `CASE` et `IF`, écrire un bloc `BEGIN...END`, choisir une branche `ELSE`, tester une présence avec `EXISTS`, comprendre une comparaison à `NULL`, répéter une boucle `WHILE` bornée, utiliser correctement `BREAK` et `CONTINUE`, puis éviter les boucles qui ne terminent jamais.

> [!important] Données et sécurité
> Les scripts `49`, `50` et `51` de ce lot **ne modifient aucune table**. Ils travaillent sur des nombres, des variables et des lectures de `LBD_GestionCommerciale`. Ils n'utilisent ni curseur ni `UPDATE` dans une boucle : en SQL Server, une opération ensembliste (`UPDATE ... WHERE ...`) est généralement préférable quand le métier consiste à modifier plusieurs lignes indépendantes.

## 1. `CASE` et `IF` ne font pas la même chose

Tu as appris `CASE` au chapitre 13 : c'est une **expression** qui calcule une valeur pour chaque ligne.

```sql
SELECT Reference, PrixCatalogue,
       CASE WHEN PrixCatalogue >= 100.00
            THEN N'Premium' ELSE N'Standard' END AS Gamme
FROM dbo.Produit
ORDER BY Reference;
```

`IF` est une instruction procédurale : elle détermine **si SQL Server exécute une instruction ou un bloc**.

```sql
USE [LBD_GestionCommerciale];
GO
DECLARE @Montant decimal(12,2) = 99.30;
IF @Montant >= 100.00
BEGIN
    SELECT N'Commande prioritaire' AS Decision;
END
ELSE
BEGIN
    SELECT N'Commande standard' AS Decision;
END;
```

La sortie ici est `Commande standard`. `IF` porte sur une condition évaluée à un moment donné, pas sur une classification de chaque ligne d'un tableau. Sans `BEGIN...END`, seule l'instruction qui suit directement la condition appartient à la branche ; les accolades ne sont **pas** une syntaxe T-SQL.

## 2. Regrouper des instructions avec `BEGIN...END`

```sql
DECLARE @Commande nvarchar(30) = N'COM-001';
IF @Commande = N'COM-001'
BEGIN
    SELECT @Commande AS NumeroConsulte;
    SELECT COUNT(*) AS NombreLignes
    FROM dbo.LigneCommande AS l
    INNER JOIN dbo.Commande AS co ON co.CommandeID = l.CommandeID
    WHERE co.NumeroCommande = @Commande;
END;
```

Ces deux `SELECT` sont dans le même bloc. Les délimiteurs `BEGIN...END` servent à regrouper des instructions, **pas** à commencer une transaction. `BEGIN TRANSACTION` et `BEGIN...END` ont des objectifs différents : la transaction protège des écritures, le bloc structure le flux du code.

## 3. Décider avec `EXISTS` et `NOT EXISTS`

En SQL métier, la simple existence d'une ligne suffit souvent à déclencher une action :

```sql
DECLARE @Numero nvarchar(30) = N'COM-001';
IF EXISTS (
    SELECT 1 FROM dbo.Commande
    WHERE NumeroCommande = @Numero
)
BEGIN
    SELECT N'Commande présente' AS Diagnostic;
END
ELSE
BEGIN
    SELECT N'Commande inconnue' AS Diagnostic;
END;
```

L'instruction `EXISTS` répond à une **question de présence** ; elle n'exige pas d'extraire toutes les colonnes. `SELECT 1` signifie « je vérifie l'existence », pas « je sélectionne la colonne 1 ». Cette approche est également appropriée lorsqu'une valeur d'identifiant ne doit pas être présumée.

## 4. Et si la condition est inconnue ?

```sql
DECLARE @Seuil decimal(10,2) = NULL;
IF @Seuil >= 20.00
    SELECT N'Seuil atteint' AS Verdict;
ELSE
    SELECT N'Seuil absent ou insuffisant' AS Verdict;
```

Une comparaison à `NULL` donne un résultat **inconnu** ; seule une condition `TRUE` déclenche le corps de `IF`. Dans cet exemple, le `ELSE` est exécuté. Pour distinguer l'absence d'une vraie valeur trop petite, teste `IS NULL` en premier :

```sql
IF @Seuil IS NULL
    SELECT N'Seuil non renseigné' AS Verdict;
ELSE IF @Seuil >= 20.00
    SELECT N'Seuil accepté' AS Verdict;
ELSE
    SELECT N'Seuil inférieur à 20' AS Verdict;
```

Ne confonds pas `= NULL` (incorrect pour tester l'absence) et `IS NULL`. L'instruction `ELSE IF` représente un `IF` imbriqué dans le `ELSE` précédent, ce qui est suffisant ici pour trois cas.

## 5. Répéter avec `WHILE`

`WHILE` vérifie une condition **avant chaque passage**. Quand elle est vraie, SQL Server exécute le bloc ; puis il la réévalue.

```sql
DECLARE @Compteur int = 1;
DECLARE @Somme int = 0;
WHILE @Compteur <= 5
BEGIN
    SET @Somme = @Somme + @Compteur;
    SET @Compteur = @Compteur + 1;
END;
SELECT @Somme AS SommeDe1A5; -- 15
```

Trace de cette exécution :

| Passage | `@Compteur` avant l'ajout | `@Somme` après l'ajout |
|---|---:|---:|
| 1 | 1 | 1 |
| 2 | 2 | 3 |
| 3 | 3 | 6 |
| 4 | 4 | 10 |
| 5 | 5 | 15 |

Après le cinquième passage, `@Compteur` vaut 6 ; la condition n'est plus vraie et la boucle s'arrête. **Une boucle sans évolution du compteur est dangereuse** : elle peut ne jamais terminer. Pour ce cours, fixe des bornes explicites et arrête toi-même toute requête imprévue dans SSMS si nécessaire.

## 6. `BREAK` et `CONTINUE`

`BREAK` sort de la boucle `WHILE` la plus proche. `CONTINUE` saute **le reste de l'itération** et retourne directement au test de condition. Ce détail est important pour éviter une boucle infinie : si tu incrémentes le compteur **après** `CONTINUE`, l'incrément n'a jamais lieu dans la branche qui saute.

```sql
DECLARE @N int = 0;
DECLARE @SommePairs int = 0;
WHILE @N < 6
BEGIN
    SET @N = @N + 1; -- progression garantie avant CONTINUE
    IF @N % 2 <> 0
        CONTINUE;
    SET @SommePairs = @SommePairs + @N;
END;
SELECT @SommePairs AS SommePairs; -- 2 + 4 + 6 = 12
```

L'opérateur `%` donne le **reste de division entière** (`6 % 2` donne 0). Un entier pair a un reste de zéro lorsqu'on le divise par 2. `CONTINUE` saute les entiers impairs et n'empêche pas `@N` d'augmenter.

Pour chercher une borne :

```sql
DECLARE @Valeur int = 1;
WHILE @Valeur <= 20
BEGIN
    IF @Valeur % 7 = 0 BREAK;
    SET @Valeur = @Valeur + 1;
END;
SELECT @Valeur AS PremierMultipleDe7; -- 7
```

Une boucle n'est pas une obligation pour tout problème : si tu dois filtrer une table de plusieurs milliers de produits, `WHERE` et les fonctions d'agrégation du SQL relationnel sont généralement plus adaptés.

## 7. Patrons métier : valider avant de poursuivre

Un contrôle simple peut empêcher la suite d'un traitement de démarrer si une commande est inconnue :

```sql
DECLARE @Numero nvarchar(30) = N'COM-001';
IF NOT EXISTS (
    SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero
)
BEGIN
    SELECT N'Numéro inconnu : arrêt du traitement' AS Resultat;
END
ELSE
BEGIN
    SELECT co.NumeroCommande, co.Statut
    FROM dbo.Commande AS co
    WHERE co.NumeroCommande = @Numero;
END;
```

Ici on **choisit une branche**, mais on ne provoque pas encore d'erreur serveur. Le chapitre 26 développera les exceptions et `THROW`. `RETURN` (introduit en profondeur au chapitre 24) permet de quitter immédiatement une procédure ou un traitement approprié.

## 8. Exercices progressifs
> [!question]- Atelier 23.1 — Décider avec IF/ELSE
> **Mission.** Déclare un montant de 99,30 et classe-le par rapport à un seuil de 100,00.
>
> **Résultat et contrôles.** Affiche une ligne `Standard`, puis modifie la variable à 149,00 et vérifie `Prioritaire`.
>
> > [!tip]- Indice
> > Utilise deux branches `BEGIN...END` ; la condition doit porter sur la variable.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > DECLARE @Montant decimal(12,2) = 99.30;
> > IF @Montant >= 100.00
> > BEGIN SELECT N'Prioritaire' AS Categorie; END
> > ELSE
> > BEGIN SELECT N'Standard' AS Categorie; END;
> > SET @Montant = 149.00;
> > IF @Montant >= 100.00
> > BEGIN SELECT N'Prioritaire' AS Categorie; END
> > ELSE
> > BEGIN SELECT N'Standard' AS Categorie; END;
> > ```
> >
> > La condition est évaluée deux fois, avec deux états distincts de la même variable. `IF` choisit quelle instruction s’exécute ; à l’inverse, `CASE` construirait une valeur pour une ligne sélectionnée.

> [!question]- Atelier 23.2 — Vérifier qu’une commande existe
> **Mission.** Pour `COM-001`, affiche `Présente` ; pour `COM-INCONNUE-23`, affiche `Absente`, sans modifier de table.
>
> **Résultat et contrôles.** Deux diagnostics, dans cet ordre : Présente puis Absente.
>
> > [!tip]- Indice
> > Utilise `IF EXISTS (SELECT 1 FROM dbo.Commande...)` avec une variable réaffectée.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > DECLARE @Numero nvarchar(30) = N'COM-001';
> > IF EXISTS (SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero)
> >     SELECT N'Présente' AS Etat;
> > ELSE
> >     SELECT N'Absente' AS Etat;
> > SET @Numero = N'COM-INCONNUE-23';
> > IF EXISTS (SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero)
> >     SELECT N'Présente' AS Etat;
> > ELSE
> >     SELECT N'Absente' AS Etat;
> > ```
> >
> > La contrainte `UNIQUE` protège les numéros métiers ; `EXISTS` se contente de tester la présence d’au moins une ligne et ne dépend pas d’un `CommandeID` inventé.

> [!question]- Atelier 23.3 — Identifier un client absent
> **Mission.** Teste la présence d’un client avec `INEXISTANT@EXAMPLE.TEST` et affiche un message indiquant l’absence.
>
> **Résultat et contrôles.** Une seule ligne : `Client introuvable`. Aucun ajout ni suppression.
>
> > [!tip]- Indice
> > Avec `IF NOT EXISTS`, la branche vraie correspond à une absence.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > DECLARE @Email nvarchar(255) = N'INEXISTANT@EXAMPLE.TEST';
> > IF NOT EXISTS (SELECT 1 FROM dbo.Client WHERE Email = @Email)
> > BEGIN
> >     SELECT N'Client introuvable' AS Message;
> > END
> > ELSE
> > BEGIN
> >     SELECT N'Client présent' AS Message;
> > END;
> > ```
> >
> > `NOT EXISTS` inverse le résultat du test de présence : si la sous-requête ne retourne aucune ligne, la branche « introuvable » s’exécute.

> [!question]- Atelier 23.4 — Distinguer une absence de valeur et une petite valeur
> **Mission.** Déclare un seuil inconnu, puis traite séparément les cas seuil absent, seuil insuffisant et seuil accepté. Vérifie les valeurs `NULL`, 10 et 30.
>
> **Résultat et contrôles.** Les trois exécutions donnent respectivement `Absent`, `Insuffisant` et `Accepté`.
>
> > [!tip]- Indice
> > Teste `IS NULL` avant `>= 20` pour éviter de confondre deux situations.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > DECLARE @Seuil decimal(10,2) = NULL;
> > -- Relancer le bloc avec 10.00 puis 30.00.
> > IF @Seuil IS NULL
> >     SELECT N'Absent' AS Diagnostic;
> > ELSE IF @Seuil >= 20.00
> >     SELECT N'Accepté' AS Diagnostic;
> > ELSE
> >     SELECT N'Insuffisant' AS Diagnostic;
> > SET @Seuil = 10.00;
> > IF @Seuil IS NULL SELECT N'Absent' AS Diagnostic;
> > ELSE IF @Seuil >= 20.00 SELECT N'Accepté' AS Diagnostic;
> > ELSE SELECT N'Insuffisant' AS Diagnostic;
> > SET @Seuil = 30.00;
> > IF @Seuil IS NULL SELECT N'Absent' AS Diagnostic;
> > ELSE IF @Seuil >= 20.00 SELECT N'Accepté' AS Diagnostic;
> > ELSE SELECT N'Insuffisant' AS Diagnostic;
> > ```
> >
> > Une comparaison avec `NULL` n’est pas vraie. `IS NULL` sépare explicitement l’absence de la notion « inférieur au seuil ». Les trois branches couvrent les valeurs de test.

> [!question]- Atelier 23.5 — Calculer une somme avec WHILE
> **Mission.** Calcule la somme des entiers 1 à 5 avec une boucle, puis affiche le compteur final.
>
> **Résultat et contrôles.** `Somme` vaut 15 ; `CompteurFinal` vaut 6. Cinq passages exactement.
>
> > [!tip]- Indice
> > La condition est testée avant le corps ; incrémente avant la fin du bloc.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > DECLARE @N int = 1, @Somme int = 0;
> > WHILE @N <= 5
> > BEGIN
> >     SET @Somme = @Somme + @N;
> >     SET @N = @N + 1;
> > END;
> > SELECT @Somme AS Somme, @N AS CompteurFinal;
> > ```
> >
> > La boucle ajoute successivement 1, 2, 3, 4 et 5. L’incrément lors du cinquième tour amène le compteur à 6, ce qui termine le `WHILE`.

> [!question]- Atelier 23.6 — Arrêter une recherche avec BREAK
> **Mission.** Parcours au maximum les entiers 1 à 20 pour trouver le premier entier divisible par 7.
>
> **Résultat et contrôles.** Le premier multiple trouvé est 7 ; la boucle ne parcourt pas 8 à 20.
>
> > [!tip]- Indice
> > Utilise `% 7` et `BREAK` dans la branche de réussite.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > DECLARE @N int = 1;
> > WHILE @N <= 20
> > BEGIN
> >     IF @N % 7 = 0 BREAK;
> >     SET @N = @N + 1;
> > END;
> > SELECT @N AS PremierMultipleDe7;
> > ```
> >
> > Les valeurs 1 à 6 ne sont pas divisibles par 7. À 7, `BREAK` arrête immédiatement la boucle. Cette démarche sert à comprendre le mot clé, non à remplacer les recherches ensemblistes sur une table.

> [!question]- Atelier 23.7 — Sauter les impairs avec CONTINUE
> **Mission.** Calcule la somme des nombres pairs compris entre 1 et 6 en utilisant explicitement `CONTINUE`.
>
> **Résultat et contrôles.** La somme vaut 12 et le compteur termine à 6. La boucle doit être garantie finie.
>
> > [!tip]- Indice
> > Incrémente `@N` **avant** le test qui peut appeler `CONTINUE`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > DECLARE @N int = 0, @Somme int = 0;
> > WHILE @N < 6
> > BEGIN
> >     SET @N = @N + 1;
> >     IF @N % 2 <> 0 CONTINUE;
> >     SET @Somme = @Somme + @N;
> > END;
> > SELECT @Somme AS SommePairs, @N AS DernierCompteur;
> > ```
> >
> > Les valeurs 1, 3 et 5 sautent le calcul ; 2 + 4 + 6 donne 12. L’incrément au début du bloc est vital : sinon les impairs pourraient provoquer une répétition infinie.

> [!question]- Atelier 23.8 — Contrôler une boucle avec une borne métier
> **Mission.** Construis une recherche du premier entier multiple de 4 à partir de 1, mais arrête-toi au plus tard à 10. Affiche la valeur trouvée et un indicateur de réussite.
>
> **Résultat et contrôles.** La recherche trouve 4 avec `Trouve` égal à 1. La boucle ne dépasse pas 10.
>
> > [!tip]- Indice
> > Combine une borne sur `@N` et un drapeau `bit` ; `BREAK` lorsque le critère est atteint.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > DECLARE @N int = 1, @Trouve bit = 0;
> > WHILE @N <= 10
> > BEGIN
> >     IF @N % 4 = 0
> >     BEGIN
> >         SET @Trouve = 1;
> >         BREAK;
> >     END;
> >     SET @N = @N + 1;
> > END;
> > SELECT @N AS Valeur, @Trouve AS Trouve;
> > ```
> >
> > La condition de boucle fixe un maximum strict. Dès 4, le drapeau devient vrai puis `BREAK` arrête la recherche. Ce contrôle reste correct même si aucun candidat ne répondait au critère : la borne 10 garantit la sortie.

## 9. Limites pratiques et mini-recette

Relance le script `49 - IF ELSE et validations metier.sql`, puis `50 - WHILE BREAK CONTINUE.sql`. Vérifie que chaque exemple termine et compare ses sorties avec les résultats déterministes expliqués dans le cours. Pour un exercice de gestion commerciale qui porte sur **l'ensemble** d'une table, privilégie toujours le `SELECT`, `GROUP BY` ou `UPDATE ... WHERE` correspondant : `WHILE` n'est pas un substitut universel au SQL ensembliste.

> [!tip] Points à retenir
> - `IF` choisit des **instructions** ; `CASE` calcule une **valeur** dans une requête.
> - `BEGIN...END` regroupe des instructions ; `BEGIN TRANSACTION` délimite une transaction.
> - Une valeur `NULL` demande `IS NULL` ; elle ne doit pas être interprétée implicitement comme zéro.
> - `BREAK` sort de la boucle, `CONTINUE` passe à l'itération suivante.
> - Une boucle doit toujours disposer d'une évolution garantie ou d'une borne de sortie.

**Référence de vérification :** [Microsoft Learn — Control-of-Flow](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/control-of-flow?view=sql-server-ver17) et [WHILE](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/while-transact-sql?view=sql-server-ver17).

**À pratiquer :** [[Étape 15 - Valider le statut d une commande|jalon 15]] après ce chapitre, puis [[Chapitre 24 - Créer et exécuter des procédures stockées|chapitre 24]].

- [ ] **Chapitre 23 validé** : huit ateliers réalisés ; branches, `NULL`, bornes et sorties de boucle expliqués. #suivi-sql-server-lbd

[[00 - Sommaire de la programmation T-SQL|Sommaire]] · [[Étape 15 - Valider le statut d une commande|Jalon 15]] · [[01 - Tableau de bord|Progression]]
