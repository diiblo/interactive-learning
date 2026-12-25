---
title: "Chapitre 13 — Classer les données avec CASE"
type: chapitre
parcours: sql-server-lbd
partie: 2
ordre: 13
obligatoire: true
tags: [sql-server, adventureworks2025, relations, analyse]
---

# Chapitre 13 — Classer les données avec CASE

> [!info] Navigation
> [[Chapitre 12 - Combiner les résultats avec UNION INTERSECT et EXCEPT|← Chapitre précédent]] · [[00 - Sommaire des relations et analyses|Sommaire de la partie 2]] · [[01 - Tableau de bord|Progression]] · [[Étape 06 - Comparer les populations commerciales|Étape suivante →]]

**Mission métier :** présenter des segments commerciaux, des canaux de commande et des indicateurs cohérents sans masquer les cas limites.

**Prérequis maîtrisés :** chapitre 12 pour les ensembles, chapitres 04 à 08 pour les conditions, les agrégats et `NULL`

**À la fin du chapitre, tu sauras :** distinguer `CASE` simple et recherché ; ordonner les `WHEN` ; gérer `NULL` et les types ; agréger conditionnellement et classer les résultats.

> [!note] Environnement commun
> Les requêtes interrogent **AdventureWorks2025 (édition OLTP)** et ne modifient aucune donnée. Les chiffres des tables sont à observer dans ton instance SQL Server : le cours fournit des invariants et des tests reproductibles, pas des résultats inventés. Les scripts sont dans le dossier `09 - Ressources et laboratoires/SQL/` (fichiers 22 à 27).


## 1. Du filtrage à la classification : une nouvelle forme de question

Jusqu'ici, `WHERE` te permettait d'**écarter** les lignes qui ne respectent pas une condition. Ton métier te demande maintenant de **conserver les lignes**, mais de leur attribuer une *étiquette* : tarif nul, tarif économique, tarif intermédiaire, tarif élevé. Ce n'est plus un filtre ; c'est un calcul de colonne.

L'expression `CASE` sert à **produire une valeur** à partir de conditions. Elle s'utilise dans `SELECT`, `ORDER BY`, `GROUP BY` et dans d'autres expressions SQL. **Ce n'est pas** la structure procédurale `IF/ELSE`, que nous étudierons seulement au chapitre 23.

Voici un exemple construit sur les vrais prix du catalogue :

```sql
USE [AdventureWorks2025];

SELECT TOP (15)
       p.ProductID,
       p.Name,
       p.ListPrice,
       CASE
           WHEN p.ListPrice = 0 THEN N'Sans prix catalogue'
           WHEN p.ListPrice < 100 THEN N'Prix inférieur à 100'
           ELSE N'Prix de 100 ou plus'
       END AS SegmentPrix
FROM Production.Product AS p
ORDER BY p.ProductID;
```

Le `CASE` est **évalué pour chaque ligne**. La requête conserve les produits et ajoute `SegmentPrix`. Le **premier `WHEN` vrai** fournit la valeur ; si aucun ne l'est, `ELSE` s'applique. `END` ferme l'expression ; `AS SegmentPrix` donne son nom à la colonne calculée. Les montants `100` et `0` sont des seuils de *démonstration*, pas des règles commerciales officielles d'AdventureWorks.

## 2. `CASE` recherché : des conditions différentes et ordonnées

La forme dite **recherchée** (*searched CASE*) vérifie plusieurs prédicats :

```sql
CASE
    WHEN condition_1 THEN resultat_1
    WHEN condition_2 THEN resultat_2
    ELSE resultat_par_defaut
END
```

L'ordre peut changer la réponse. Considère ces deux fragments :

```sql
-- Correct : le cas le plus restrictif est testé d'abord.
CASE
    WHEN ListPrice >= 1000 THEN N'Premium'
    WHEN ListPrice >= 100 THEN N'Standard'
    ELSE N'Économique ou non tarifé'
END

-- Piège : une référence à 1500 sera déjà capturée par >= 100.
CASE
    WHEN ListPrice >= 100 THEN N'Standard'
    WHEN ListPrice >= 1000 THEN N'Premium'
    ELSE N'Économique ou non tarifé'
END
```

Le prix `1500` satisfait les deux conditions, mais le premier `WHEN` applicable gagne. Pour des intervalles croissants, vérifie leurs frontières : à 99,99 ; 100 ; 999,99 ; 1000. Tu pourras choisir d'autres seuils dans les projets, à condition de les documenter.

**Important :** le moteur SQL peut évaluer certaines expressions avant de choisir un résultat `CASE`, notamment des agrégats contenus dans les conditions. `CASE` n'est donc pas une garantie générale de court-circuit pour protéger une opération dangereuse. Pour une division, nous allons utiliser `NULLIF` plutôt que compter sur un `WHEN`.

## 3. `CASE` simple : comparer une même valeur à plusieurs constantes

Lorsque toutes les branches comparent la **même expression** à des valeurs, tu peux utiliser la forme simple :

```sql
SELECT TOP (20)
       h.SalesOrderID,
       h.OnlineOrderFlag,
       CASE h.OnlineOrderFlag
           WHEN 1 THEN N'En ligne'
           WHEN 0 THEN N'Hors ligne'
           ELSE N'Indéterminé'
       END AS Canal
FROM Sales.SalesOrderHeader AS h
ORDER BY h.SalesOrderID;
```

`CASE h.OnlineOrderFlag WHEN 1 ...` se lit « si cette valeur vaut 1 ». La forme simple convient aux **égalités** ; pour les comparaisons de type `>=`, `<` ou les combinaisons avec `AND`, utilise `CASE WHEN condition`.

Une remarque sur la colonne `OnlineOrderFlag` : elle est de type booléen SQL Server (`bit`) dans la base. Elle ne signifie pas que les autres commandes viennent forcément d'un magasin physique ; nous choisissons une étiquette prudente : « hors ligne ».

## 4. Penser à `NULL` avant de classer

`NULL` représente l'absence de valeur, pas un zéro ni une chaîne vide. Pour une couleur produit :

```sql
SELECT TOP (20)
       p.ProductID,
       p.Color,
       CASE
           WHEN p.Color IS NULL THEN N'Couleur non renseignée'
           ELSE p.Color
       END AS CouleurAffichee
FROM Production.Product AS p
ORDER BY p.ProductID;
```

Avec `CASE Color WHEN NULL THEN ...`, la branche `NULL` **ne fonctionne pas comme on l'espère** : une comparaison de type égalité avec `NULL` n'est pas vraie. Utilise **`IS NULL` dans un `CASE` recherché**.

Si tu **omets `ELSE`**, SQL Server renvoie `NULL` pour une ligne dont aucune branche ne s'applique. Il peut être utile de laisser volontairement ce `NULL`, mais ce choix doit être explicite.

## 5. Les types retournés par CASE

Toutes les branches de `THEN` et `ELSE` forment **une seule expression SQL** ; son type est déterminé selon les règles de précédence de types du moteur. Évite ce mélange :

```sql
-- À ne PAS prendre comme solution : mélange de nombre et de texte.
-- CASE WHEN ListPrice = 0 THEN N'Non tarifé' ELSE ListPrice END
```

`ListPrice` est numérique, `N'Non tarifé'` est du texte : SQL Server peut tenter une conversion invalide. Deux solutions sûres : retourner du **texte partout** (en convertissant explicitement le prix) ou retourner du **numérique partout**. Pour notre rapport, le plus clair est de garder `ListPrice` comme colonne numérique et d'ajouter **une colonne texte distincte** qui porte seulement l'étiquette.

Le préfixe `N` devant un texte indique un littéral Unicode, important pour les accents. Il n'empêche pas la conversion de types quand les branches mélangent nombres et textes.

## 6. Agrégation conditionnelle : calculer plusieurs indicateurs en une lecture

Le chapitre 08 t'a appris `COUNT`, `SUM` et `GROUP BY`. Tu peux maintenant compter **séparément plusieurs populations** dans un même tableau de bord :

```sql
SELECT
    COUNT(*) AS TotalProduits,
    SUM(CASE WHEN ListPrice > 0 THEN 1 ELSE 0 END) AS ProduitsTarifes,
    SUM(CASE WHEN ListPrice = 0 THEN 1 ELSE 0 END) AS ProduitsSansPrix,
    SUM(CASE WHEN Color IS NULL THEN 1 ELSE 0 END) AS CouleurManquante
FROM Production.Product;
```

Le `CASE` transforme chaque ligne en `1` ou `0`, et `SUM` additionne ces indicateurs. C'est une **agrégation conditionnelle**, utile pour préparer un rapport métier sans multiplier les requêtes.

**Contrôle :** si `ListPrice` n'est pas `NULL` dans ce schéma, `ProduitsTarifes + ProduitsSansPrix = TotalProduits` (les prix négatifs éventuels ne sont pas inclus par ce découpage ; avant d'affirmer cette égalité, vérifie `ListPrice >= 0` dans les données ou prévois un troisième groupe pour les négatifs). Pour un contrôle sûr indépendant des valeurs : `ProduitsTarifes <= TotalProduits` et `CouleurManquante <= TotalProduits`.

Voici un découpage exhaustif, y compris pour des valeurs inattendues :

```sql
SELECT
    SUM(CASE WHEN ListPrice > 0 THEN 1 ELSE 0 END) AS Positifs,
    SUM(CASE WHEN ListPrice = 0 THEN 1 ELSE 0 END) AS Zeros,
    SUM(CASE WHEN ListPrice < 0 THEN 1 ELSE 0 END) AS Negatifs,
    SUM(CASE WHEN ListPrice IS NULL THEN 1 ELSE 0 END) AS Absents,
    COUNT(*) AS Total
FROM Production.Product;
```

La somme des quatre groupes vaut nécessairement `Total` : chaque produit entre dans **un seul** groupe, positif, nul, négatif ou `NULL`.

## 7. Regrouper par une catégorie calculée

Pour obtenir **une ligne par segment**, il faut répéter l'expression dans `GROUP BY` : un alias défini dans `SELECT` n'est pas directement réutilisable dans le `GROUP BY` du même niveau SQL Server.

```sql
SELECT
    CASE
        WHEN p.ListPrice = 0 THEN N'Sans prix'
        WHEN p.ListPrice < 100 THEN N'En dessous de 100'
        ELSE N'100 et plus'
    END AS SegmentPrix,
    COUNT(*) AS NombreProduits
FROM Production.Product AS p
GROUP BY
    CASE
        WHEN p.ListPrice = 0 THEN N'Sans prix'
        WHEN p.ListPrice < 100 THEN N'En dessous de 100'
        ELSE N'100 et plus'
    END
ORDER BY SegmentPrix;
```

La répétition est correcte mais peu agréable à maintenir. Au chapitre 14, **une CTE** nous permettra de calculer `SegmentPrix` dans une première étape, puis d'agréger cette colonne **sans répéter** le `CASE`.

## 8. `CASE` dans le tri, sans changer les lignes

Pour mettre les couleurs manquantes à la fin d'un affichage sans les supprimer :

```sql
SELECT TOP (20) ProductID, Name, Color
FROM Production.Product
ORDER BY
    CASE WHEN Color IS NULL THEN 1 ELSE 0 END,
    Color,
    ProductID;
```

Le premier critère produit `0` quand la couleur existe, `1` si elle est absente. Le second trie les couleurs renseignées ; `ProductID` départage les égalités. Le tri est déterministe avec cette clé finale. `CASE` peut donc servir au **classement**, pas seulement à la présentation d'une colonne.

## 9. Un calcul robuste avec NULLIF

Dans des rapports, on voudra calculer un ratio. Si le dénominateur peut valoir zéro, écrire directement une division risque l'erreur. Le chapitre 07 a introduit `NULLIF` :

```sql
SELECT TOP (12)
       ProductID,
       StandardCost,
       ListPrice,
       100.0 * (ListPrice - StandardCost) / NULLIF(ListPrice, 0)
           AS EcartRelatifPct
FROM Production.Product
ORDER BY ProductID;
```

`NULLIF(ListPrice, 0)` rend `NULL` lorsque le prix catalogue vaut zéro ; la division produit alors `NULL` au lieu d'une erreur de division par zéro. **Ce pourcentage n'est pas une marge commerciale constatée** : il compare coût standard et prix catalogue, sans connaître les coûts réels et remises des ventes.

> [!tip] Grille de contrôle avant de valider
> Pour toute classification `CASE`, définis une règle pour les cas limites (`NULL`, zéro, seuil égal), puis prouve que les étiquettes couvrent **toutes** les lignes que tu souhaites classer. Pour toute agrégation conditionnelle, indique ce que représentent les `1` et les `0`.


## À toi de pratiquer

> [!question]- Atelier 13.1 — Classer les prix sans retirer de produit
> **Mission.** Afficher 20 produits (`ProductID`, `Name`, `ListPrice`, `Niveau`) ; `Niveau` vaut `Sans prix` pour 0, `Inférieur à 100` pour un prix positif inférieur à 100, et `100 ou plus` sinon. Trier par `ProductID`.
>
> **Contrôles.** Quatre colonnes, au plus 20 lignes ; les produits de prix zéro sont distincts des produits de prix positif inférieur à 100.
>
> > [!tip]- Indice
> > Teste d'abord le zéro, puis l'intervalle strictement positif et enfin le reste.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (20) ProductID, Name, ListPrice,
> >        CASE
> >            WHEN ListPrice = 0 THEN N'Sans prix'
> >            WHEN ListPrice > 0 AND ListPrice < 100 THEN N'Inférieur à 100'
> >            ELSE N'100 ou plus (ou valeur atypique)'
> >        END AS Niveau
> > FROM Production.Product
> > ORDER BY ProductID;
> > ```
> >
> > L'ordre des branches sépare les prix nuls des prix positifs. L'`ELSE` explicite évite de masquer d'éventuelles données atypiques négatives ou absentes sous une étiquette trompeuse.

> [!question]- Atelier 13.2 — Étiqueter le canal de commande
> **Mission.** Lister les 15 premières commandes par identifiant avec `SalesOrderID`, `OnlineOrderFlag` et `Canal` (`En ligne` ou `Hors ligne`).
>
> **Contrôles.** Trois colonnes ; correspondance entre `bit` et libellé ; ordre par identifiant.
>
> > [!tip]- Indice
> > C'est un `CASE` simple sur `OnlineOrderFlag`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (15) SalesOrderID, OnlineOrderFlag,
> >        CASE OnlineOrderFlag
> >            WHEN 1 THEN N'En ligne'
> >            WHEN 0 THEN N'Hors ligne'
> >            ELSE N'Non déterminé'
> >        END AS Canal
> > FROM Sales.SalesOrderHeader
> > ORDER BY SalesOrderID;
> > ```
> >
> > La forme simple évite d'écrire des conditions identiques sur chaque branche. L'`ELSE` documente le cas inattendu, même si le champ `bit` est censé représenter 0/1.

> [!question]- Atelier 13.3 — Rendre explicite une couleur manquante
> **Mission.** Afficher les 15 premiers produits avec une colonne `CouleurAffichee` indiquant `Non renseignée` lorsque `Color` est `NULL`.
>
> **Contrôles.** Les couleurs non nulles sont conservées ; aucune ligne supprimée.
>
> > [!tip]- Indice
> > Utilise `CASE WHEN Color IS NULL`, surtout pas `WHEN Color = NULL`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (15) ProductID, Name, Color,
> >        CASE WHEN Color IS NULL THEN N'Non renseignée'
> >             ELSE Color END AS CouleurAffichee
> > FROM Production.Product
> > ORDER BY ProductID;
> > ```
> >
> > La branche `IS NULL` détecte l'absence correctement. `CASE` complète les colonnes sans filtrer les lignes contrairement à `WHERE`.

> [!question]- Atelier 13.4 — Produire quatre indicateurs de prix
> **Mission.** Dans une seule ligne, afficher le nombre de produits au prix positif, nul, négatif, absent ainsi que le total. Expliquer pourquoi les quatre comptages couvrent les fiches.
>
> **Contrôles.** La somme des quatre comptages égale toujours le total, même avec données atypiques.
>
> > [!tip]- Indice
> > Additionne `CASE WHEN ... THEN 1 ELSE 0 END` pour chaque groupe, plus `COUNT(*)`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT
> >  SUM(CASE WHEN ListPrice > 0 THEN 1 ELSE 0 END) AS Positifs,
> >  SUM(CASE WHEN ListPrice = 0 THEN 1 ELSE 0 END) AS Zeros,
> >  SUM(CASE WHEN ListPrice < 0 THEN 1 ELSE 0 END) AS Negatifs,
> >  SUM(CASE WHEN ListPrice IS NULL THEN 1 ELSE 0 END) AS Absents,
> >  COUNT(*) AS Total
> > FROM Production.Product;
> > ```
> >
> > Chaque ligne appartient exactement à une des quatre familles de valeurs, et y contribue pour 1. Cela permet une égalité d'audit non dépendante de la sauvegarde.

> [!question]- Atelier 13.5 — Mettre en évidence un seuil élevé
> **Mission.** Afficher les produits dont `ListPrice > 0` avec une étiquette `Premium` si `ListPrice >= 1000`, `Standard` si `ListPrice >= 100`, sinon `Économique` ; trier par prix décroissant puis identifiant.
>
> **Contrôles.** Aucune valeur >= 1000 classée `Standard` ; les égalités aux seuils sont traitées.
>
> > [!tip]- Indice
> > Teste `>= 1000` AVANT `>= 100`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT ProductID, Name, ListPrice,
> >        CASE
> >            WHEN ListPrice >= 1000 THEN N'Premium'
> >            WHEN ListPrice >= 100 THEN N'Standard'
> >            ELSE N'Économique'
> >        END AS Gamme
> > FROM Production.Product
> > WHERE ListPrice > 0
> > ORDER BY ListPrice DESC, ProductID;
> > ```
> >
> > La requête filtre d'abord les prix positifs, puis classe les fiches restantes en cherchant du seuil le plus élevé au plus faible.

> [!question]- Atelier 13.6 — Compter les commandes en ligne et hors ligne
> **Mission.** Produire une seule ligne contenant `TotalCommandes`, `EnLigne` et `HorsLigne` depuis `SalesOrderHeader` ; vérifier l'addition.
>
> **Contrôles.** EnLigne + HorsLigne = TotalCommandes si le champ `bit` est non nullable et contient seulement 0/1, comme attendu par le schéma.
>
> > [!tip]- Indice
> > Deux agrégations `SUM(CASE ...)` avec les modalités 1 et 0.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT COUNT(*) AS TotalCommandes,
> >  SUM(CASE WHEN OnlineOrderFlag = 1 THEN 1 ELSE 0 END) AS EnLigne,
> >  SUM(CASE WHEN OnlineOrderFlag = 0 THEN 1 ELSE 0 END) AS HorsLigne
> > FROM Sales.SalesOrderHeader;
> > ```
> >
> > Les deux tests comparent la même colonne aux deux valeurs possibles du champ `bit`. Le total donne la vérification croisée.

> [!question]- Atelier 13.7 — Agrégation par gamme de prix
> **Mission.** Compter les produits selon deux catégories : `Sans prix` si `ListPrice = 0`, `Avec prix` sinon. Utiliser `CASE` dans `SELECT` et dans `GROUP BY`.
>
> **Contrôles.** Une ligne par catégorie présente ; la somme des effectifs correspond au total du catalogue.
>
> > [!tip]- Indice
> > Duplique à l'identique le `CASE` dans `GROUP BY`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT CASE WHEN ListPrice = 0 THEN N'Sans prix'
> >             ELSE N'Autres valeurs' END AS Segment,
> >        COUNT(*) AS Nombre
> > FROM Production.Product
> > GROUP BY CASE WHEN ListPrice = 0 THEN N'Sans prix'
> >               ELSE N'Autres valeurs' END
> > ORDER BY Segment;
> > ```
> >
> > Le `CASE` du `GROUP BY` définit les groupes, pas l'alias seul. `Autres valeurs` est un libellé volontairement rigoureux qui inclut aussi les cas atypiques éventuels.

> [!question]- Atelier 13.8 — Trier les couleurs manquantes en dernier
> **Mission.** Afficher `TOP (25)` `ProductID`, `Name`, `Color`, avec les couleurs renseignées d'abord, puis les `NULL`. Pour un groupe identique, départager par identifiant.
>
> **Contrôles.** Aucune ligne sans couleur avant une ligne à couleur renseignée ; tri stable grâce à `ProductID`.
>
> > [!tip]- Indice
> > Le premier terme d'`ORDER BY` doit rendre 0 quand la couleur existe et 1 quand elle est absente.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [AdventureWorks2025];
> > SELECT TOP (25) ProductID, Name, Color
> > FROM Production.Product
> > ORDER BY CASE WHEN Color IS NULL THEN 1 ELSE 0 END,
> >          Color, ProductID;
> > ```
> >
> > La clé calculée `0/1` impose la position des valeurs manquantes avant de trier la colonne. La troisième clé stabilise le tri ; le `TOP` prend les premières lignes de cet ordre.


## Autoévaluation et validation

Avant de valider, vérifie à la main les seuils 0, 100 et 1000, ainsi que la couleur `NULL`. Présente tes partitions et explique si un produit peut tomber dans deux catégories, ou dans aucune. La rigueur des libellés métier compte autant que la syntaxe du `CASE`.

- [ ] **Chapitre 13 validé** : exemples exécutés, ateliers résolus puis contrôlés, erreurs comprises. #suivi-sql-server-lbd

[[Chapitre 12 - Combiner les résultats avec UNION INTERSECT et EXCEPT|← Chapitre précédent]] · [[00 - Sommaire des relations et analyses|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[Étape 06 - Comparer les populations commerciales|Suite →]]
