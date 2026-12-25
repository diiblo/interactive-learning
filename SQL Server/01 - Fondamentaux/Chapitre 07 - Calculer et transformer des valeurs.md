---
title: "Chapitre 07 — Calculer et transformer des valeurs"
type: chapitre
parcours: sql-server-lbd
partie: 1
ordre: 7
obligatoire: true
tags: [sql-server, adventureworks2025, fondamentaux]
---

# Chapitre 07 — Calculer et transformer des valeurs

> [!info] Navigation
> [[Chapitre 06 - Recherches avec IN BETWEEN LIKE et NULL|← Chapitre 06]] · [[00 - Sommaire des fondamentaux|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 08 - Regrouper et résumer les données|Chapitre 08 →]]

**Mission :** faire évoluer le catalogue AdventureWorks2025 : calculer des prix théoriques, afficher des noms lisibles, rendre explicites les valeurs manquantes et obtenir des repères calendaires utiles au métier.

**Prérequis :** chapitres 01–06. Tu sais sélectionner, filtrer, trier, limiter et rechercher les données de `Production.Product` et de `Person.Person`. Nous n'utilisons encore ni jointure, ni `GROUP BY`, ni variable.

**À la fin :** tu sauras distinguer une **colonne stockée** d'une **valeur calculée**, convertir explicitement un type, manipuler du texte et des dates et expliquer les conséquences des valeurs `NULL` sur ces opérations.

## 1. Une expression dans `SELECT` ne modifie pas la base

Dans `Production.Product`, `ListPrice` est un **prix catalogue** et `StandardCost` un **coût standard**. Ils ne représentent ni le prix réellement payé par un client ni une quantité vendue. Une différence entre ces deux valeurs constitue seulement un **écart théorique**, pas un bénéfice comptable.

```sql
USE [AdventureWorks2025];

SELECT ProductID,
       Name,
       ListPrice,
       StandardCost,
       ListPrice - StandardCost AS EcartTheorique
FROM Production.Product
ORDER BY ProductID ASC;
```

**Décomposition :** SQL Server lit les colonnes de chaque ligne, effectue la soustraction pour **cette ligne** et donne au résultat le nom `EcartTheorique`. L'alias après `AS` est un intitulé d'affichage : il ne crée pas de colonne physique. Aucune donnée n'est écrite dans la table. Une différence négative est possible et doit être **conservée**, pas supprimée arbitrairement.

On peut aussi calculer un montant simulé avec multiplication, division ou addition :

```sql
SELECT TOP (8) ProductID,
       Name,
       ListPrice,
       ListPrice * 1.10 AS PrixMajoreBrut,
       (ListPrice + 25) * 1.10 AS PrixAvecForfait
FROM Production.Product
ORDER BY ProductID ASC;
```

Ici, `1.10` signifie « multiplier par 110 % » ; ce n'est **pas** le calcul d'une taxe réglementaire. Comme en mathématiques, les multiplications et divisions sont effectuées avant les additions et soustractions ; les parenthèses définissent un ordre explicite.

## 2. Arrondir une valeur avec `ROUND`

Un nombre affiché avec des décimales peut devenir difficile à interpréter. `ROUND(nombre, précision)` arrondit numériquement :

```sql
SELECT TOP (8) ProductID,
       ListPrice,
       ROUND(ListPrice * 1.10, 2) AS PrixArrondi
FROM Production.Product
ORDER BY ProductID ASC;
```

Le second argument `2` signifie **deux positions après la virgule**. Attention : `ROUND` change la **valeur**, mais le type SQL conserve parfois son échelle d'origine. Une colonne `money` peut donc encore s'afficher avec quatre chiffres après la virgule, même lorsque les deux derniers sont zéro. Pour contrôler le type du résultat, il faut une conversion explicite.

## 3. Convertir les types : `CAST` et `TRY_CONVERT`

SQL Server distingue nombres entiers (`int`), décimaux (`decimal(p,s)`), textes (`varchar`/`nvarchar`) et dates. Une conversion trop large ou mal choisie peut perdre des informations.

```sql
SELECT TOP (8) ProductID,
       ListPrice,
       CAST(ROUND(ListPrice * 1.10, 2) AS decimal(12,2)) AS PrixSimule
FROM Production.Product
ORDER BY ProductID ASC;
```

Dans `decimal(12,2)`, **12** représente le nombre maximal total de chiffres significatifs et **2** le nombre de chiffres après la virgule. L'opération reste en lecture seule.

Lorsque le texte à convertir est incertain, `TRY_CONVERT` permet de tester sans faire échouer la requête sur une valeur non convertible :

```sql
SELECT TRY_CONVERT(decimal(8,2), '149.90') AS ConversionValide,
       TRY_CONVERT(decimal(8,2), 'inconnu') AS ConversionImpossible;
```

Ici, la première colonne vaut numériquement **149,90** et la seconde vaut **`NULL`** : le texte `'inconnu'` ne représente pas un prix. `TRY_CONVERT` peut tout de même échouer si une conversion est explicitement interdite entre les types demandés ; ce n'est pas une garantie contre toute erreur SQL.

> [!warning] Ne confonds pas mise en forme et calcul
> `CAST(... AS decimal(12,2))` produit une valeur numérique à deux décimales ; il ne crée pas une chaîne formatée en euros et n'impose pas une virgule française. Les paramètres régionaux de l'interface peuvent modifier l'apparence, pas le nombre sous-jacent.

## 4. Construire du texte avec `CONCAT`, `UPPER` et `LEN`

L'équipe commerciale veut un annuaire lisible. `Person.Person` fournit `FirstName`, `LastName` et `MiddleName` ; ce sont des colonnes **de la même table** : aucune jointure n'est nécessaire.

```sql
SELECT TOP (10) BusinessEntityID,
       FirstName,
       LastName,
       CONCAT(FirstName, ' ', LastName) AS NomComplet,
       UPPER(LastName) AS NomEnMajuscules
FROM Person.Person
ORDER BY BusinessEntityID ASC;
```

- `CONCAT` assemble plusieurs éléments en texte ; il traite les arguments `NULL` comme du texte vide. L'espace `' '` est ajouté volontairement entre prénom et nom.
- `UPPER` produit une version en majuscules ; `LOWER` produit des minuscules. Ces changements concernent **l'affichage de la requête**, pas la valeur stockée.
- `LEN(texte)` compte les caractères d'une chaîne **sans les espaces de fin** ; ce n'est pas un comptage d'octets. `LEFT(texte, 3)` renvoie au maximum les trois premiers caractères.

```sql
SELECT TOP (10) BusinessEntityID,
       LastName,
       LEN(LastName) AS LongueurNom,
       LEFT(LastName, 3) AS PrefixeTroisLettres
FROM Person.Person
ORDER BY BusinessEntityID ASC;
```

**Piège :** `CONCAT(FirstName, ' ', MiddleName, ' ', LastName)` pourrait créer **deux espaces** quand `MiddleName` manque. Pour les noms simples du cours, on utilise prénom + nom uniquement. Nous apprendrons plus tard à normaliser ces cas complexes selon des règles métier.

## 5. Remplacer une valeur manquante dans le résultat

`NULL` n'est pas du texte. À la place d'une couleur absente, on peut demander un libellé de présentation :

```sql
SELECT TOP (15) ProductID,
       Name,
       Color,
       COALESCE(Color, N'Non renseignée') AS CouleurAffichee
FROM Production.Product
ORDER BY ProductID ASC;
```

`COALESCE(a, b)` choisit la **première expression non `NULL`**. Si `Color` est renseignée, sa valeur reste affichée ; sinon, le texte de remplacement apparaît. **La valeur en base demeure `NULL`** : ce libellé n'est pas une correction des données.

Attention à la différence entre trois situations : `NULL` est absent, `''` est une chaîne vide mais connue, et `0` est un nombre. `COALESCE(Color, ...)` ne transforme pas les chaînes vides.

### Éviter une division par zéro avec `NULLIF`

`NULLIF(a, b)` renvoie `NULL` si les deux expressions sont égales ; sinon, il renvoie `a`. On peut l'utiliser pour empêcher une division par un **prix égal à zéro** :

```sql
SELECT TOP (15) ProductID,
       ListPrice,
       StandardCost,
       ROUND((ListPrice - StandardCost) * 100.0 /
             NULLIF(ListPrice, 0), 2) AS TauxEcartPourcent
FROM Production.Product
ORDER BY ProductID ASC;
```

Lorsque `ListPrice` vaut zéro, `NULLIF(ListPrice, 0)` produit `NULL`, et le quotient produit `NULL` au lieu de provoquer une division par zéro. Le taux porte sur le **prix catalogue**, pas sur un chiffre d'affaires. Une division par `NULL` n'est **pas** égale à zéro : elle donne une valeur manquante.

## 6. Extraire et décaler des dates

Dans `Production.Product`, `SellStartDate` indique le début de commercialisation du produit, **pas** une date de commande. Une date peut être absente : filtre-la lorsque tu souhaites un calendrier certain.

```sql
SELECT TOP (12) ProductID,
       Name,
       SellStartDate,
       YEAR(SellStartDate) AS AnneeDebut,
       MONTH(SellStartDate) AS MoisDebut
FROM Production.Product
WHERE SellStartDate IS NOT NULL
ORDER BY SellStartDate ASC, ProductID ASC;
```

`YEAR(date)` extrait l'année ; `MONTH(date)` extrait le mois. Ces fonctions transforment la date **pour l'affichage**. Pour conserver un filtre efficace sur un intervalle daté, nous privilégions toujours les bornes du chapitre 06, plutôt que de filtrer systématiquement sur `YEAR(colonne)`.

`DATEADD(unité, quantité, date)` décale une date ; `DATEDIFF(unité, début, fin)` compte les **frontières de l'unité traversées**, pas nécessairement des périodes complètes écoulées :

```sql
SELECT TOP (12) ProductID,
       Name,
       SellStartDate,
       DATEADD(day, 30, SellStartDate) AS DatePlusTrenteJours
FROM Production.Product
WHERE SellStartDate IS NOT NULL
ORDER BY ProductID ASC;
```

Exemple fixe, vérifiable sans AdventureWorks :

```sql
SELECT DATEDIFF(day, '20250101', '20250104') AS JoursEntreDeuxDates;
```

Le résultat est **3**, car trois changements de date sont franchis. Avec des heures, `DATEDIFF(day, ...)` ne mesure pas précisément une durée de 24 heures : il compte les frontières de jours.

## 7. Choisir le bon outil

| Besoin | Fonction ou expression | Précaution |
|---|---|---|
| Écart entre deux prix | `ListPrice - StandardCost` | Écart théorique, pas bénéfice réel |
| Prix théorique à deux décimales | `CAST(ROUND(..., 2) AS decimal(12,2))` | Ne modifie aucune colonne |
| Conversion de texte incertain | `TRY_CONVERT(decimal(8,2), texte)` | Retour `NULL` si conversion ordinaire échoue |
| Nom affiché sur une ligne | `CONCAT(FirstName, ' ', LastName)` | Les arguments `NULL` sont traités comme des chaînes vides |
| Couleur de secours | `COALESCE(Color, N'Non renseignée')` | Ne met pas à jour la table |
| Pourcentage avec prix nul | `NULLIF(ListPrice, 0)` | Produit un résultat `NULL` si le dénominateur manque |
| Année de commercialisation | `YEAR(SellStartDate)` | Date de vente **début**, non date d'achat |
| Date à plus 30 jours | `DATEADD(day, 30, SellStartDate)` | Ajouter des jours calendaires, pas ouvrés |

## 8. Ateliers — sept transformations ciblées
> [!question]- Atelier 07.1 — Calculer un écart sans modifier le catalogue
> **À faire :** Pour les produits dont le prix catalogue est **strictement positif**, afficher `ProductID`, `Name`, `ListPrice`, `StandardCost` et une colonne calculée `EcartTheorique`. Trier par écart **décroissant**, puis par `ProductID` croissant. Aucun `TOP` : la responsable souhaite consulter tout le classement.
>
> **Vérification :** Chaque ligne possède un prix positif ; `EcartTheorique` est égal à `ListPrice - StandardCost`. L'ordre secondaire distingue deux écarts égaux.
>
> > [!tip]- Indice
> > Écris le calcul directement dans `SELECT`, avec un alias. La même expression peut être reprise dans `ORDER BY` grâce à son alias.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, ListPrice, StandardCost,
> >        ListPrice - StandardCost AS EcartTheorique
> > FROM Production.Product
> > WHERE ListPrice > 0
> > ORDER BY EcartTheorique DESC, ProductID ASC;
> > ```
> >
> > `WHERE` élimine les prix nuls avant l'affichage. La soustraction est effectuée ligne par ligne et n'écrit rien en base. `ORDER BY EcartTheorique` désigne l'alias de la colonne calculée ; un écart négatif reste possible si le coût dépasse le prix.

> [!question]- Atelier 07.2 — Simuler une majoration de 8 %
> **À faire :** Présenter les **12 premiers produits par identifiant** avec `ProductID`, `Name`, `ListPrice` et un prix fictif **majoré de 8 %**, alias `PrixMajore`, arrondi et converti en `decimal(12,2)`. Le catalogue ne doit pas être modifié.
>
> **Vérification :** Au plus 12 lignes, classées par identifiant ; pour chaque produit, `PrixMajore` est le prix catalogue multiplié par **1,08**, arrondi à deux décimales.
>
> > [!tip]- Indice
> > Utilise `TOP (12)` avec `ORDER BY ProductID`; le calcul comporte `ROUND(ListPrice * 1.08, 2)`, puis `CAST(... AS decimal(12,2))`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (12) ProductID, Name, ListPrice,
> >        CAST(ROUND(ListPrice * 1.08, 2) AS decimal(12,2)) AS PrixMajore
> > FROM Production.Product
> > ORDER BY ProductID ASC;
> > ```
> >
> > La multiplication calcule un prix simulé, `ROUND` l'arrondit numériquement et `CAST` fixe une échelle de deux décimales. Il s'agit d'une simulation interne, pas d'une TVA ni d'une mise à jour de tarif.

> [!question]- Atelier 07.3 — Créer un annuaire lisible
> **À faire :** Afficher les **15 premières personnes par identifiant** avec `BusinessEntityID`, `FirstName`, `LastName`, un nom complet `NomComplet` (prénom, espace, nom) et `NomMajuscules` (nom seul en majuscules).
>
> **Vérification :** Au plus 15 lignes ; le nom complet reprend exactement prénom + espace + nom et le nom majuscule reste dérivé de `LastName`.
>
> > [!tip]- Indice
> > La fonction `CONCAT` accepte plusieurs éléments ; pour les majuscules, réutilise `UPPER`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (15) BusinessEntityID, FirstName, LastName,
> >        CONCAT(FirstName, ' ', LastName) AS NomComplet,
> >        UPPER(LastName) AS NomMajuscules
> > FROM Person.Person
> > ORDER BY BusinessEntityID ASC;
> > ```
> >
> > `CONCAT` fabrique le libellé sans changer `FirstName` ni `LastName`. `UPPER` agit uniquement sur le résultat affiché. Le tri par identifiant rend les quinze lignes reproductibles.

> [!question]- Atelier 07.4 — Afficher les couleurs absentes explicitement
> **À faire :** Lister les produits **sans couleur renseignée** en affichant `ProductID`, `Name`, `Color` et `CouleurAffichee`, où la dernière colonne contient le texte `Non renseignée`. Trier par `ProductID` croissant.
>
> **Vérification :** Toutes les couleurs brutes sont `NULL`, mais chaque `CouleurAffichee` contient exactement `Non renseignée`.
>
> > [!tip]- Indice
> > Sélectionne les lignes avec `IS NULL`, puis utilise `COALESCE(Color, N'Non renseignée')` dans les colonnes retournées.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, Color,
> >        COALESCE(Color, N'Non renseignée') AS CouleurAffichee
> > FROM Production.Product
> > WHERE Color IS NULL
> > ORDER BY ProductID ASC;
> > ```
> >
> > La sélection `WHERE Color IS NULL` cible uniquement les données absentes. `COALESCE` ajoute une présentation lisible sans remplacer la valeur source dans AdventureWorks.

> [!question]- Atelier 07.5 — Tester une conversion fiable
> **À faire :** Sans utiliser de table, exécuter un `SELECT` qui essaie de convertir `'299.95'` et `'prix inconnu'` en `decimal(8,2)`, sous les alias `MontantValide` et `MontantInvalide`.
>
> **Vérification :** Une seule ligne : la valeur numérique est 299,95 et l'autre colonne est `NULL` (pas zéro et pas le texte original).
>
> > [!tip]- Indice
> > Une requête `SELECT` peut contenir seulement des expressions, sans `FROM`. Utilise deux appels de `TRY_CONVERT`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > SELECT TRY_CONVERT(decimal(8,2), '299.95') AS MontantValide,
> >        TRY_CONVERT(decimal(8,2), 'prix inconnu') AS MontantInvalide;
> > ```
> >
> > Cette expérience isolée démontre le contrat de `TRY_CONVERT` sur deux textes : une conversion admissible renvoie un `decimal`, un texte non numérique renvoie `NULL`. N'utilise pas une vraie colonne de prix pour simuler une erreur qui n'existe peut-être pas dans AdventureWorks.

> [!question]- Atelier 07.6 — Préparer un calendrier produit
> **À faire :** Pour les produits ayant une `SellStartDate` connue, afficher les **10 premiers par date croissante**, puis identifiant, avec `ProductID`, `Name`, `SellStartDate`, `AnneeDebut`, `MoisDebut` et `DatePlusTrenteJours`.
>
> **Vérification :** Au plus 10 lignes ; année et mois correspondent à la date d'origine et `DatePlusTrenteJours` est exactement 30 jours calendaires après `SellStartDate`.
>
> > [!tip]- Indice
> > Filtre avec `IS NOT NULL`. Utilise `YEAR`, `MONTH`, `DATEADD(day, 30, ...)`, puis `ORDER BY SellStartDate, ProductID`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (10) ProductID, Name, SellStartDate,
> >        YEAR(SellStartDate) AS AnneeDebut,
> >        MONTH(SellStartDate) AS MoisDebut,
> >        DATEADD(day, 30, SellStartDate) AS DatePlusTrenteJours
> > FROM Production.Product
> > WHERE SellStartDate IS NOT NULL
> > ORDER BY SellStartDate ASC, ProductID ASC;
> > ```
> >
> > Le filtre enlève les dates absentes, ce qui permet de contrôler toutes les colonnes calculées. `DATEADD(day, 30, ...)` préserve l'heure éventuelle et ajoute des jours calendaires, pas trente jours ouvrés.

> [!question]- Atelier 07.7 — Calculer un taux malgré les prix nuls
> **À faire :** Afficher les **20 premiers produits par identifiant** avec `ProductID`, `ListPrice`, `StandardCost` et `TauxEcartPourcent`, calculé comme `(ListPrice - StandardCost) * 100 / ListPrice`, arrondi à deux décimales. La requête ne doit **pas** échouer si `ListPrice` vaut zéro.
>
> **Vérification :** Au plus 20 lignes ; pour tout `ListPrice` égal à zéro, le taux affiché est `NULL` et la requête ne produit pas d'erreur de division par zéro.
>
> > [!tip]- Indice
> > Ne filtre pas les prix nuls : le but est de les garder. Remplace le dénominateur par `NULLIF(ListPrice, 0)`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (20) ProductID, ListPrice, StandardCost,
> >        ROUND((ListPrice - StandardCost) * 100.0 /
> >              NULLIF(ListPrice, 0), 2) AS TauxEcartPourcent
> > FROM Production.Product
> > ORDER BY ProductID ASC;
> > ```
> >
> > `NULLIF(ListPrice, 0)` renvoie `NULL` lorsque le dénominateur est zéro : le taux devient inconnu plutôt que de déclencher une division interdite. Multiplier par `100.0` exprime un pourcentage calculé sur le tarif catalogue, sans valeur commerciale officielle.

## 9. Compréhension, limites et dépannage

| Symptôme | Cause | Correction |
|---|---|---|
| Un prix arrondi affiche quatre décimales | Le type de sortie conserve son échelle | Utiliser `CAST(... AS decimal(12,2))` si deux décimales sont requises |
| La division échoue sur certains produits | `ListPrice` peut être égal à zéro | Utiliser `NULLIF(ListPrice, 0)` comme dénominateur |
| Une couleur manquante s'affiche comme texte de remplacement | `COALESCE` a modifié le **résultat**, pas la base | Conserver `Color` dans la sortie pour vérifier la donnée brute |
| L'annuaire affiche un espace supplémentaire | Un champ facultatif de nom a été concaténé sans condition | Dans nos exercices, assembler uniquement prénom et nom |
| Le nombre de jours semble incohérent avec les heures | `DATEDIFF(day, ...)` compte les **frontières** de jours | Ne pas l'utiliser comme chronomètre précis |

**Questions rapides :** un `SELECT` contenant une soustraction modifie-t-il la base ? Que renvoie `TRY_CONVERT` pour un texte non numérique ? Pourquoi `NULLIF(ListPrice, 0)` n'est-il pas équivalent à `WHERE ListPrice > 0` ? Quelle information métier décrit réellement `SellStartDate` ?

> [!success]- Réponses et justification
> Non, `SELECT` ne modifie aucune donnée. `TRY_CONVERT` renvoie `NULL` sur la conversion numérique impossible étudiée. `NULLIF` garde la ligne et rend son taux non calculable ; le filtre `WHERE` éliminerait la ligne. `SellStartDate` indique le début de commercialisation et ne constitue pas la date d'une vente au client.

**Pour aller plus loin :** au [[Chapitre 08 - Regrouper et résumer les données|chapitre 08]], nous passerons d'un calcul **par produit** à des résultats **sur plusieurs produits à la fois** grâce aux agrégations.

**Références officielles :** [ROUND](https://learn.microsoft.com/fr-fr/sql/t-sql/functions/round-transact-sql?view=sql-server-ver17) · [CAST/CONVERT](https://learn.microsoft.com/fr-fr/sql/t-sql/functions/cast-and-convert-transact-sql?view=sql-server-ver17) · [TRY_CONVERT](https://learn.microsoft.com/fr-fr/sql/t-sql/functions/try-convert-transact-sql?view=sql-server-ver17) · [CONCAT](https://learn.microsoft.com/fr-fr/sql/t-sql/functions/concat-transact-sql?view=sql-server-ver17) · [DATEADD](https://learn.microsoft.com/fr-fr/sql/t-sql/functions/dateadd-transact-sql?view=sql-server-ver17).

- [x] **Chapitre 07 validé** : sept ateliers résolus ; calculs, types, texte, `NULL` et dates compris. #suivi-sql-server-lbd ✅ 2026-11-18

**Navigation :** [[Chapitre 06 - Recherches avec IN BETWEEN LIKE et NULL|← Chapitre 06]] · [[Chapitre 08 - Regrouper et résumer les données|Chapitre 08 →]] · [[00 - Sommaire des fondamentaux|Sommaire]]
