---
title: "Chapitre 16 — Concevoir un modèle relationnel"
type: chapitre
parcours: sql-server-lbd
partie: 3
ordre: 16
obligatoire: true
tags: [sql-server, adventureworks2025, modelisation, conception]
---

# Chapitre 16 — Concevoir un modèle relationnel


> [!info] Navigation
> [[Chapitre 15 - Analyser avec les fonctions de fenêtre|← Chapitre 15]] · [[00 - Sommaire de la modélisation et des manipulations|Sommaire de la partie 3]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 17 - Créer une base des tables et des contraintes|Chapitre suivant →]]

**Mission :** passer des besoins d'une boutique à un modèle de données cohérent, sans commencer par écrire du SQL. Une erreur de conception reste difficile à corriger même quand les requêtes sont parfaitement écrites.

**Prérequis :** chapitres 01 à 15 ; surtout clés et jointures (09), `NULL` (06) et regroupements (08). Nous ne supposons aucune connaissance de `CREATE TABLE` : c'est le sujet du chapitre 17.

**Objectifs :** identifier entités et attributs, distinguer les identifiants et les références métier, analyser des cardinalités, transformer une relation plusieurs-à-plusieurs en table de liaison, comprendre la normalisation jusqu'à la 3NF et choisir des types SQL Server adaptés.

> [!important] Deux bases, deux usages
> `AdventureWorks2025` reste une **source officielle en lecture seule** pour observer de vraies relations. Dans les chapitres 17 et 18, les écritures seront faites **exclusivement** dans `LBD_GestionCommerciale`, une base de laboratoire dédiée créée sous ton contrôle. Ne lance jamais les scripts d'écriture dans AdventureWorks.

## 1. Commencer par les questions métier

Imagine une boutique qui doit enregistrer des clients, des articles et leurs commandes. Avant de choisir des colonnes, il faut demander : **qu'est-ce qu'une commande, à quoi appartient-elle et comment décrit-on son contenu ?**

- Un **client** possède un nom et une adresse e-mail ; il peut n'avoir passé aucune commande.
- Une **commande** appartient à un client et porte un numéro métier, une date et un statut.
- Un **produit** possède une référence, un libellé et un prix catalogue ; il peut n'avoir jamais été commandé.
- Une **ligne de commande** indique quel produit figure dans quelle commande, la quantité et le prix réellement retenu à cette date.

Le dernier point est important : `PrixCatalogue` et `PrixUnitaire` ne représentent pas la même chose. Le tarif catalogue peut changer ; une ligne de commande doit conserver le prix appliqué au moment de la commande. Déduire systématiquement l'ancien montant de la fiche produit ferait réécrire l'histoire des ventes.

## 2. Une table : un type d'entité ou de relation

Voici le modèle retenu, en termes simples :

```text
Client (1) ─── (0..N) Commande (1) ─── (1..N) LigneCommande
                                                  (0..N) │
                                                         │ (1)
                                                       Produit
```

La lecture « un client peut avoir zéro, une ou plusieurs commandes » est différente de « une commande dépend d'exactement un client ». Pour la ligne, les règles métier disent qu'une commande **finalisée** doit contenir au moins une ligne ; la base que nous allons créer permettra toutefois une commande **brouillon sans ligne**. Cette distinction entre règle applicative et règle immédiatement imposée par les contraintes SQL évite de promettre une garantie que notre schéma ne fournit pas.

Le tableau de conception sert de contrat pour les chapitres suivants :

| Table | Identifiant technique | Clé métier | Liens |
|---|---|---|---|
| `Client` | `ClientID` | `Email` unique dans ce laboratoire | — |
| `Produit` | `ProduitID` | `Reference` unique | — |
| `Commande` | `CommandeID` | `NumeroCommande` unique | `ClientID` vers `Client` |
| `LigneCommande` | `(CommandeID, ProduitID)` | une occurrence de chaque produit par commande | les deux clés vers `Commande` et `Produit` |

**Hypothèse explicite :** une commande comporte au maximum une ligne par produit. Si le besoin exige plusieurs lignes du même produit (remises différentes, lots, dates de livraison), il faudrait un `LigneCommandeID` propre à chaque ligne. Nous ne prétendons pas que le modèle actuel convient à toutes les entreprises.

## 3. Clé primaire, clé étrangère et clé métier

Une **clé primaire (PK)** identifie une ligne sans ambiguïté : aucun doublon, aucune valeur nulle. Un identifiant numérique généré (`ClientID`) est simple à référencer même si le nom ou l'e-mail d'un client évolue.

Une **clé étrangère (FK)** relie une ligne enfant à une clé existante d'une table parent : `Commande.ClientID` doit désigner un client présent dans `Client`. Le moteur vérifie cette cohérence lors des insertions et modifications.

Une **clé métier** correspond à une valeur déjà reconnaissable par l'organisation : le numéro `COM-001`, la référence `CLAV-001` ou l'e-mail de contact. On peut imposer son unicité avec `UNIQUE` sans en faire la clé primaire. Attention : un e-mail peut être modifié ou partagé dans la vraie vie ; ici, son unicité est une **règle pédagogique choisie**, pas une vérité universelle.

Les commandes n'enregistrent donc pas directement `NomClient` ou `EmailClient` : elles stockent `ClientID` et laissent les jointures retrouver les autres informations.

## 4. Les cardinalités empêchent des erreurs coûteuses

Une relation « un-à-plusieurs » se place généralement par une FK dans la table du **côté plusieurs**. Un client peut avoir dix commandes : il n'est pas nécessaire de créer dix colonnes `Commande1`, `Commande2`, etc.

Une relation « plusieurs-à-plusieurs » nécessite une table de liaison. Un produit peut être acheté dans plusieurs commandes, et une commande peut contenir plusieurs produits. Sans `LigneCommande`, on aurait soit des colonnes répétées dans `Commande`, soit une duplication des informations produit sur toutes les commandes.

**Attention à la granularité :** la table `Commande` a une ligne par commande ; `LigneCommande` a une ligne par couple commande–produit. C'est pourquoi additionner `TotalDue` après une jointure aux détails d'AdventureWorks pouvait compter une commande plusieurs fois : nous avions rencontré ce piège aux chapitres 09 et 15.

## 5. Normaliser sans transformer le cours en théorie abstraite

Les formes normales aident à éviter anomalies d'insertion, de mise à jour et de suppression.

**Première forme normale (1NF).** Une cellule porte une valeur du domaine choisi, pas une liste arbitraire séparée par des virgules. Une colonne `Produits = 'Clavier,Souris,Ecran'` rend les quantités, prix et recherches difficiles : on crée des lignes dans `LigneCommande`.

**Deuxième forme normale (2NF).** Si la clé est composite, un attribut non clé doit dépendre de **toute** cette clé, pas seulement d'une partie. Dans `LigneCommande(CommandeID, ProduitID)`, `Quantite` dépend des deux identifiants ; `NomProduit` ne dépend que de `ProduitID`, donc reste dans `Produit`. Pour une table à clé primaire simple, le problème de dépendance partielle sur une clé composite ne se pose pas.

**Troisième forme normale (3NF).** Évite qu'un attribut non clé décrive un autre attribut non clé au lieu de l'entité identifiée. Si on stocke `CodePostal`, `Ville` et qu'une règle métier garantit `CodePostal → Ville` dans le contexte étudié, une table référentielle peut être pertinente ; mais cette dépendance n'est pas universellement vraie. La normalisation doit partir de **règles vérifiées**, pas de suppositions géographiques.

La normalisation ne signifie pas « jamais de données copiées ». `LigneCommande.PrixUnitaire` est volontairement **historique** : il représente le prix accepté lors de la commande, pas le tarif actuel du produit.

## 6. Choisir les types : un choix de sens, pas seulement de taille

| Donnée | Type retenu | Pourquoi |
|---|---|---|
| Identifiant interne | `int` | clé simple, adaptée à un petit laboratoire |
| Texte et accents | `nvarchar(n)` | caractères Unicode, longueur bornée selon le métier |
| Date de commande | `date` | la date suffit dans notre laboratoire ; pas d'heure à stocker |
| Montant de prix | `decimal(10,2)` | précision décimale fixe, préférable à `float` pour les prix |
| Quantité | `int` | nombre entier ; une contrainte imposera une valeur positive |
| Actif / inactif | `bit` | état binaire explicite |

`decimal(10,2)` accepte dix chiffres de précision **dont deux après la virgule**. Il n'impose pas à lui seul un prix positif : il faudra un `CHECK`. De même, `nvarchar(255)` définit une capacité, mais pas la validité d'une adresse e-mail.

**`NULL` n'est ni zéro ni une chaîne vide.** Nous choisissons `NOT NULL` pour les informations nécessaires (par exemple `Commande.ClientID`). Pour les informations réellement facultatives, `NULL` peut être autorisé ; il faudra alors traiter explicitement ces absences dans les requêtes.

## 7. Observer l'équivalent dans AdventureWorks2025

L'exemple suivant ne crée rien. Il illustre une relation déjà connue :

```sql
USE [AdventureWorks2025];

SELECT TOP (8)
       h.SalesOrderID, h.CustomerID, h.OrderDate,
       d.SalesOrderDetailID, d.ProductID, d.OrderQty
FROM Sales.SalesOrderHeader AS h
INNER JOIN Sales.SalesOrderDetail AS d
    ON d.SalesOrderID = h.SalesOrderID
ORDER BY h.SalesOrderID, d.SalesOrderDetailID;
```

Un même `SalesOrderID` peut apparaître plusieurs fois, parce que **les lignes détaillées** sont différentes. Ce n'est pas un doublon accidentel du modèle. Le chapitre 17 te fera construire une version volontairement plus petite de cette structure.

## 8. Atelier de conception avant de toucher au moteur

Le principe : justifier **où vit chaque information**. Une bonne solution n'est pas seulement quatre noms de tables : elle explicite les identifiants, les liens et les règles d'intégrité.

## À toi de pratiquer

Les sept ateliers suivants sont des décisions de conception. Le SQL d'installation sera enseigné au chapitre 17 : **aucun atelier de ce chapitre ne demande de créer une table**.
> [!question]- Atelier 16.1 — Identifier les entités d’une boutique
> **Mission.** À partir de « Un client commande des produits ; une commande est datée et contient plusieurs quantités », proposer les entités et la place de `Quantite`.
>
> **Tests.** Quatre entités ou relations identifiées ; aucune colonne `Produit1`/`Produit2` ; la quantité dépend d’une commande **et** d’un produit.
>
> > [!tip]- Indice
> > Cherche les objets qui existent indépendamment ; les données propres à leur association vont dans la table de liaison.
>
> > [!success]- Corrigé expliqué
> > Les tables sont `Client`, `Produit`, `Commande` et `LigneCommande`. `Quantite` appartient à `LigneCommande`, car un même produit peut être commandé dans des quantités différentes selon la commande. La stocker dans `Produit` perdrait cette distinction ; créer `Produit1`, `Produit2` dans `Commande` limiterait arbitrairement le nombre d'articles.
> [!question]- Atelier 16.2 — Placer la clé étrangère au bon endroit
> **Mission.** Un client peut avoir zéro à plusieurs commandes. Choisir entre `Client.CommandeID` et `Commande.ClientID` et expliquer le choix.
>
> **Tests.** Une seule FK et pas de groupe de colonnes répétées ; une commande ne peut pas appartenir à deux clients dans ce modèle.
>
> > [!tip]- Indice
> > La clé étrangère se trouve habituellement dans la table du côté « plusieurs ».
>
> > [!success]- Corrigé expliqué
> > La FK est `Commande.ClientID` : chaque commande référence exactement un client. Mettre `CommandeID` dans `Client` empêcherait de représenter plusieurs commandes simplement. Le « zéro commande » signifie que certains clients n'ont encore aucune ligne correspondante dans `Commande`, pas que `ClientID` peut être nul dans une commande.
> [!question]- Atelier 16.3 — Identifier une clé primaire composée
> **Mission.** Une commande peut contenir plusieurs produits ; le même produit ne doit apparaître qu’une fois par commande. Choisir la PK de `LigneCommande` et définir ses deux FK.
>
> **Tests.** Les deux valeurs de la PK identifient une seule ligne ; deux références vers des tables parents.
>
> > [!tip]- Indice
> > Une combinaison peut être unique sans que chacun de ses composants le soit séparément.
>
> > [!success]- Corrigé expliqué
> > La PK est `(CommandeID, ProduitID)`. `CommandeID` référence `Commande(CommandeID)` et `ProduitID` référence `Produit(ProduitID)`. Une commande peut contenir un produit A et un produit B ; le produit A peut figurer dans deux commandes. Seule la **paire** ne doit pas se répéter. Cette règle sera appliquée par `PRIMARY KEY (CommandeID, ProduitID)` au chapitre 17.
> [!question]- Atelier 16.4 — Détecter une anomalie de normalisation
> **Mission.** La table imaginaire `Commande(Numero, NomClient, EmailClient, Produit1, Produit2, Produit3)` doit accepter un nombre variable d’articles. Identifier deux défauts et proposer une correction.
>
> **Tests.** Une anomalie sur le client et une anomalie sur les articles, toutes deux traitées.
>
> > [!tip]- Indice
> > Pense à ce qui se passe si un client change de nom ou commande quatre produits.
>
> > [!success]- Corrigé expliqué
> > `NomClient` et `EmailClient` seraient répétés dans chaque commande ; changer l'e-mail obligerait à corriger plusieurs lignes, avec risque de contradictions. Les colonnes `Produit1..3` empêchent une quatrième référence et rendent les quantités difficiles à représenter. On sépare `Client`, `Commande`, `Produit`, puis `LigneCommande` pour porter une ligne par article commandé.
> [!question]- Atelier 16.5 — Choisir des types justifiés
> **Mission.** Proposer les types SQL Server de `Reference`, `Libelle`, `DateCommande`, `PrixCatalogue`, `Quantite` et `Actif` et expliquer au moins trois choix.
>
> **Tests.** Prix exact à deux décimales, texte Unicode, quantité entière, état binaire et date sans heure.
>
> > [!tip]- Indice
> > Ne choisis pas `float` pour le prix ; pour les libellés, garde une taille raisonnable.
>
> > [!success]- Corrigé expliqué
> > `Reference nvarchar(30)`, `Libelle nvarchar(120)`, `DateCommande date`, `PrixCatalogue decimal(10,2)`, `Quantite int`, `Actif bit`. `nvarchar` accepte les caractères accentués ; `decimal(10,2)` évite les approximations binaires typiques de `float` ; `date` indique que l'heure n'a pas de sens dans ce laboratoire ; `bit` représente l'activité d'une fiche. Des contraintes compléteront les types pour interdire quantités négatives et références en double.
> [!question]- Atelier 16.6 — Distinguer prix actuel et prix historique
> **Mission.** Une souris coûte 19,50 € lors de la commande `COM-001`, puis son tarif catalogue passe à 24 €. Où stocker les deux prix ? Quel montant doit afficher l’historique ?
>
> **Tests.** Le passé ne doit pas changer après une modification du tarif catalogue.
>
> > [!tip]- Indice
> > Quel prix dépend du produit aujourd’hui ? Quel prix dépend du produit **dans une commande donnée** ?
>
> > [!success]- Corrigé expliqué
> > `Produit.PrixCatalogue` contient le tarif actuel (24,00 € après changement). `LigneCommande.PrixUnitaire` contient le prix appliqué lors de `COM-001` (19,50 €). L'historique restitue 19,50 € par unité. Si la ligne contient trois unités, son montant est `3 × 19,50 = 58,50 €` ; multiplier par 24 € constituerait une réécriture erronée de la commande.
> [!question]- Atelier 16.7 — Faire évoluer une règle métier
> **Mission.** Un responsable demande désormais plusieurs lignes du même produit dans une commande (livraisons en deux lots). La PK actuelle `(CommandeID, ProduitID)` convient-elle ? Proposer une alternative et son coût.
>
> **Tests.** Identifier le conflit d’unicité et présenter un nouvel identifiant de ligne ou une clé incluant un critère stable.
>
> > [!tip]- Indice
> > Une clé primaire ne peut pas identifier deux lignes dont toutes les composantes sont identiques.
>
> > [!success]- Corrigé expliqué
> > Non : la PK composée interdit deux lignes ayant les mêmes `CommandeID` et `ProduitID`. Une solution consiste à ajouter `LigneCommandeID` comme PK indépendante, et conserver les deux FK ; les mêmes produits pourront alors figurer plusieurs fois. Il faudra décider si une colonne `NumeroLigne` doit également être unique par commande. **Coût :** modèle et requêtes changent ; on ne modifie pas la PK d'une base en production sans plan de migration et vérification des données existantes.

## Contrôle avant de continuer

Tu dois pouvoir tracer le chemin `Client → Commande → LigneCommande → Produit`, expliquer pourquoi une ligne commande mémorise un prix unitaire historique et justifier la PK composée du laboratoire. Si tu hésites, reprends les ateliers 16.3 et 16.6 avant d'écrire du `CREATE TABLE`.

**Chapitre suivant :** [[Chapitre 17 - Créer une base des tables et des contraintes|mettre ce modèle en œuvre dans une base isolée]].

- [ ] **Chapitre 16 validé** : modèle argumenté et sept ateliers vérifiés. #suivi-sql-server-lbd

[[00 - Sommaire de la modélisation et des manipulations|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 17 - Créer une base des tables et des contraintes|→ Chapitre 17]]
