---
title: "Chapitre 18 — Insérer des données de manière fiable"
type: chapitre
parcours: sql-server-lbd
partie: 3
ordre: 18
obligatoire: true
tags: [sql-server, adventureworks2025, modelisation, insert]
---

# Chapitre 18 — Insérer des données de manière fiable


> [!info] Navigation
> [[Chapitre 17 - Créer une base des tables et des contraintes|← Chapitre 17]] · [[00 - Sommaire de la modélisation et des manipulations|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[Étape 10 - Charger un jeu de commandes controle|Jalon 10 après ce chapitre →]]

**Mission métier :** alimenter correctement notre petite base commerciale sans créer de doublons involontaires, sans perdre les relations et sans confondre numéro métier et identifiant automatique.

**Prérequis obligatoires :** chapitres 16 et 17 ; scripts `31` puis `32` exécutés ; base active `LBD_GestionCommerciale` vérifiée. Le chapitre 11 a déjà enseigné `NOT EXISTS`, et le 09 les jointures : nous pouvons les réutiliser pour sécuriser des exemples.

**Tu vas apprendre :** `INSERT INTO ... VALUES`, insertion de plusieurs lignes, liste explicite des colonnes, `N'...'` pour Unicode, `IDENTITY`, `DEFAULT`, `INSERT ... SELECT`, contrôles d'unicité et d'intégrité, et vérification des données avec `SELECT`.

> [!danger] Écriture exclusivement dans la base d'exercice
> **Jamais d'`INSERT` sur AdventureWorks2025.** Le script `33 - Donnees de demonstration du laboratoire.sql` commence par `USE [LBD_GestionCommerciale]` et refuse de continuer si les quatre tables attendues n'existent pas. Fais d'abord les exemples dans ton laboratoire isolé. Les manipulations des chapitres 19 et 21 expliqueront plus tard `UPDATE`, `DELETE` et les transactions ; ne les utilise pas encore comme « solution rapide » pour corriger tes essais.

## 1. Ce que fait réellement INSERT

`CREATE TABLE` prépare des colonnes et des règles ; `INSERT` ajoute une ou plusieurs **lignes**. La forme la plus claire nomme les colonnes concernées :

```sql
USE [LBD_GestionCommerciale];

INSERT INTO dbo.Client (Nom, Email)
VALUES (N'Ada Martin', N'ada.martin@example.test');
```

Ici, `ClientID` est omis parce qu'il est produit par `IDENTITY(1,1)`. La colonne `Actif` est omise parce que son `DEFAULT (1)` la rend vraie par défaut. Le préfixe `N` devant la chaîne indique une **chaîne Unicode** SQL Server. Même pour des noms sans accents, adopte cette écriture quand la colonne est `nvarchar`.

**Évite `INSERT INTO dbo.Client VALUES (...)` sans noms de colonnes.** Un changement dans la table peut casser le sens des valeurs ou provoquer un échec. Lister les colonnes protège la lisibilité et une partie des évolutions de schéma.

Attention : exécuter deux fois l'insertion précédente produira une erreur d'unicité sur `Email`. Ce n'est pas une panne : **la contrainte protège les données**. Tu vas apprendre à rendre les scripts d'initialisation reproductibles.

## 2. Préparer des données sans casser la reproductibilité

Le script `33` ajoute trois clients identifiés par leurs e-mails, trois produits identifiés par leurs références, deux commandes identifiées par leurs numéros métier, et trois lignes de commande. Il comporte des gardes `WHERE NOT EXISTS` pour éviter les doublons au second passage.

**Pourquoi ces identifiants métier ?** `IDENTITY` peut générer des nombres différents si tu as effectué d'autres exercices avant l'initialisation. Le cours ne suppose donc jamais qu'Ada a `ClientID = 1` ni qu'une commande a `CommandeID = 1`. Nous les retrouverons par des clés `UNIQUE` stables.

Données pédagogiques attendues après la préparation initiale, dans une base vierge :

| Entité | Valeurs de référence |
|---|---|
| Clients | Ada (`ada.martin@example.test`), Mehdi (`mehdi.diallo@example.test`), Lina (`lina.chen@example.test`) |
| Produits | Clavier `CLAV-001` : 39,90 ; Souris `SOUR-002` : 19,50 ; Écran `ECR-003` : 149,00 |
| Commandes | `COM-001` pour Ada au 2026-01-10 ; `COM-002` pour Mehdi au 2026-01-11 |
| Lignes | `COM-001` : deux claviers + une souris ; `COM-002` : un écran |

Les deux commandes ont un statut `Confirmee`. Le montant par ligne vient de `Quantite × PrixUnitaire` **historique**, pas du tarif catalogue supposé actuel. Les sommes déterministes de ce jeu précis sont **99,30** pour `COM-001` et **149,00** pour `COM-002` ; le script vérifie les identifiants avant d'insérer, donc ces valeurs sont vérifiables même si les numéros techniques varient. Si tu ajoutes des lignes aux mêmes commandes, les totaux évolueront : ne prétends pas que ce sont des valeurs universelles d'une installation déjà modifiée.

## 3. Insérer plusieurs lignes d'un coup

Une seule instruction `INSERT` peut contenir plusieurs groupes de valeurs :

```sql
-- Exemple sur une table indépendante des commandes métier.
INSERT INTO dbo.Ex18_Observation (Libelle, Note)
VALUES
    (N'Lisibilité', 8),
    (N'Reproductibilité', 9),
    (N'Intégrité', 10);
```

Nous créerons cette petite table dans un atelier. Chaque groupe respecte **le même ordre de colonnes**. Une insertion de plusieurs lignes est pratique pour un petit jeu de test, mais rejouer sans contrôle un script de ce type peut réinsérer les lignes si aucune contrainte ne l'empêche. Le chapitre ne t'invite pas à remplacer les protections d'unicité par des suppositions sur le contenu.

## 4. DEFAULT et colonnes absentes

La table `dbo.Commande` possède un défaut pour `DateCommande` et `Statut`. L'exemple suivant n'indique pas ces valeurs, donc SQL Server fournit la date courante et le statut `Brouillon` :

```sql
INSERT INTO dbo.Commande (NumeroCommande, ClientID)
SELECT N'EX18-BROUILLON', c.ClientID
FROM dbo.Client AS c
WHERE c.Email = N'lina.chen@example.test'
  AND NOT EXISTS (
      SELECT 1 FROM dbo.Commande
      WHERE NumeroCommande = N'EX18-BROUILLON'
  );
```

Cette forme introduit aussi `INSERT ... SELECT`, que nous expliquerons ci-dessous. **Ne confonds pas colonne omise et `NULL` explicite** : la colonne `Statut` étant `NOT NULL`, tenter d'insérer `NULL` à sa place provoquerait une erreur malgré le défaut.

`DateCommande` vaut la date du serveur au moment de l'insertion, et non une date fixée à l'avance. Le test consiste à comparer à `CONVERT(date, SYSDATETIME())` juste après l'insertion ; si tu exécutes à cheval sur minuit, la date peut changer entre les deux requêtes.

## 5. Alimenter une FK sans deviner l'identifiant IDENTITY

La commande porte `ClientID`, mais nous identifions le client grâce à son e-mail unique :

```sql
INSERT INTO dbo.Commande (NumeroCommande, ClientID, DateCommande, Statut)
SELECT N'EX18-ADA', c.ClientID, '20260112', N'Brouillon'
FROM dbo.Client AS c
WHERE c.Email = N'ada.martin@example.test'
  AND NOT EXISTS (
      SELECT 1 FROM dbo.Commande
      WHERE NumeroCommande = N'EX18-ADA'
  );
```

**Lecture :** le `SELECT` produit une ligne au maximum parce que `Email` est `UNIQUE`. La commande copie l'identifiant technique réel de ce client. Sans correspondance sur l'e-mail, **zéro ligne est insérée** : il faut alors vérifier que l'initialisation a bien créé le client, et ne pas interpréter le silence comme une réussite.

`WHERE NOT EXISTS` permet ici de rejouer l'exemple **séquentiellement** sur une base de formation. Il n'est pas, à lui seul, une protection parfaite contre deux sessions qui insèrent exactement au même moment ; la véritable garantie d'unicité reste la contrainte `UNIQUE (NumeroCommande)`.

## 6. Insérer une ligne de commande avec deux références

```sql
INSERT INTO dbo.LigneCommande
    (CommandeID, ProduitID, Quantite, PrixUnitaire)
SELECT c.CommandeID, p.ProduitID, 2, 39.90
FROM dbo.Commande AS c
CROSS JOIN dbo.Produit AS p
WHERE c.NumeroCommande = N'EX18-ADA'
  AND p.Reference = N'CLAV-001'
  AND NOT EXISTS (
      SELECT 1
      FROM dbo.LigneCommande AS l
      WHERE l.CommandeID = c.CommandeID
        AND l.ProduitID = p.ProduitID
  );
```

`CROSS JOIN` combine ici **au plus une commande et un produit** grâce aux filtres sur leurs clés `UNIQUE`. Ce n'est pas une jointure à employer sans réfléchir sur deux grandes tables : elle formerait toutes les paires possibles. Elle est introduite ici explicitement pour obtenir les deux identifiants techniques à partir de références métier connues.

**Règles vérifiées :** la commande et le produit doivent exister ; une quantité négative viole le `CHECK` ; une deuxième ligne du même produit dans la même commande viole la PK composée. Nous enregistrons aussi un prix par unité pour figer le prix négocié.

## 7. Vérifier après chaque modification

Une instruction qui s'exécute ne prouve pas que les données sont celles que tu avais imaginées. Voici trois contrôles :

```sql
USE [LBD_GestionCommerciale];

-- 1. Retrouver les clients attendus par leur clé métier.
SELECT ClientID, Nom, Email, Actif
FROM dbo.Client
WHERE Email IN (N'ada.martin@example.test',
                N'mehdi.diallo@example.test',
                N'lina.chen@example.test')
ORDER BY Email;

-- 2. Vérifier que chaque commande correspond à un client.
SELECT co.NumeroCommande, cl.Nom, co.DateCommande, co.Statut
FROM dbo.Commande AS co
INNER JOIN dbo.Client AS cl ON cl.ClientID = co.ClientID
WHERE co.NumeroCommande IN (N'COM-001', N'COM-002')
ORDER BY co.NumeroCommande;

-- 3. Lire chaque prix historique avec sa quantité.
SELECT co.NumeroCommande, p.Reference, l.Quantite, l.PrixUnitaire,
       l.Quantite * l.PrixUnitaire AS MontantLigne
FROM dbo.LigneCommande AS l
INNER JOIN dbo.Commande AS co ON co.CommandeID = l.CommandeID
INNER JOIN dbo.Produit AS p ON p.ProduitID = l.ProduitID
WHERE co.NumeroCommande IN (N'COM-001', N'COM-002')
ORDER BY co.NumeroCommande, p.Reference;
```

Il faut **trois lignes de détail** après initialisation sur une base vierge : deux pour `COM-001`, une pour `COM-002`. Les montants doivent être calculés à partir des valeurs enregistrées, pas de suppositions sur les `IDENTITY`.

## 8. Erreurs fréquentes

| Situation | Réaction du moteur ou risque | Méthode correcte |
|---|---|---|
| Insérer manuellement un ID auto-généré | Erreur sans `IDENTITY_INSERT` | Omettre la colonne `IDENTITY` |
| Omettre une colonne `NOT NULL` sans défaut | Erreur d'insertion | Fournir sa valeur |
| Insérer un e-mail déjà existant | Refus par `UNIQUE` | Chercher d'abord la clé métier |
| Référencer un client inexistant | Refus par `FOREIGN KEY` | Insérer le parent avant l'enfant |
| Prix ou quantité négatifs interdits | Refus par `CHECK` | Valider les valeurs avant l'insertion |
| Deviner que `ClientID` vaut 1 | Association au mauvais parent possible | Retrouver l'ID par `Email` unique |
| Rejouer un `INSERT VALUES` librement | Doublons ou erreur | Script de chargement protégé, données de test isolées |

## À toi de pratiquer

Les neuf ateliers montent en difficulté. Les premiers manipulent les tables du laboratoire ; certains créent une table `Ex18_` **distincte** pour ne pas modifier les deux commandes de référence. Les corrigés gardent chaque insertion ciblée et ses tests explicites. Les commandes et produits des scripts de préparation doivent exister avant les ateliers qui y font référence.
> [!question]- Atelier 18.1 — Insérer un nouveau client sans fixer son ID
> **Mission.** Ajouter `Nora Petit`, e-mail `nora.petit@example.test`, à `dbo.Client`. Laisser SQL Server produire `ClientID` et le défaut `Actif` ; éviter le doublon si l’exercice est rejoué.
>
> **Tests.** Une seule ligne avec cet e-mail ; `Actif` vaut 1 ; ne pas supposer une valeur numérique de `ClientID`.
>
> > [!tip]- Indice
> > Utilise `INSERT ... SELECT` avec `WHERE NOT EXISTS`, puis un `SELECT` filtré par e-mail.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > INSERT INTO dbo.Client (Nom, Email)
> > SELECT N'Nora Petit', N'nora.petit@example.test'
> > WHERE NOT EXISTS (
> >     SELECT 1 FROM dbo.Client
> >     WHERE Email = N'nora.petit@example.test'
> > );
> > SELECT ClientID, Nom, Email, Actif
> > FROM dbo.Client
> > WHERE Email = N'nora.petit@example.test';
> > ```
> >
> > La condition empêche une seconde insertion séquentielle. `ClientID` n'est pas donné : c'est une identité technique. `Actif` vaut `1` grâce au défaut. `WHERE` sur l'e-mail unique constitue un test précis indépendamment des autres clients présents dans ta base.
> [!question]- Atelier 18.2 — Insérer trois mesures dans une table indépendante
> **Mission.** Créer une table d’atelier `dbo.Ex18_Observation` avec `ObservationID` automatique, `Libelle` unique et `Note` entier de 0 à 10. Ajouter **en une seule instruction** les observations `Lisibilite` (8), `Integrite` (9) et `Reproductibilite` (10).
>
> **Tests.** Trois libellés différents et trois notes attendues. La deuxième exécution brute de l’INSERT sera refusée par `UNIQUE` : exécute l’INSERT une seule fois.
>
> > [!tip]- Indice
> > Le `CREATE TABLE` provient du chapitre 17 ; `INSERT VALUES` accepte plusieurs groupes `(valeur1, valeur2)`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > IF OBJECT_ID(N'dbo.Ex18_Observation', N'U') IS NULL
> > BEGIN
> >     CREATE TABLE dbo.Ex18_Observation (
> >         ObservationID int IDENTITY(1,1) NOT NULL,
> >         Libelle nvarchar(60) NOT NULL,
> >         Note int NOT NULL,
> >         CONSTRAINT PK_Ex18_Observation PRIMARY KEY (ObservationID),
> >         CONSTRAINT UQ_Ex18_Observation_Libelle UNIQUE (Libelle),
> >         CONSTRAINT CK_Ex18_Observation_Note CHECK (Note BETWEEN 0 AND 10)
> >     );
> > END;
> > -- Exécuter l'INSERT suivant une seule fois dans une table vierge :
> > INSERT INTO dbo.Ex18_Observation (Libelle, Note)
> > VALUES (N'Lisibilite', 8),
> >        (N'Integrite', 9),
> >        (N'Reproductibilite', 10);
> > SELECT Libelle, Note
> > FROM dbo.Ex18_Observation
> > ORDER BY Libelle;
> > ```
> >
> > Les trois groupes `VALUES` correspondent aux deux colonnes listées. La PK est générée, l'unicité des libellés empêche les répétitions et le `CHECK` impose l'échelle 0 à 10. **Test après un premier chargement réussi** : trois lignes. Si tu as déjà chargé la table, relancer directement les trois valeurs provoque une erreur de doublon, ce qui est normal ; ne supprime pas la contrainte pour « réparer ».
> [!question]- Atelier 18.3 — S’appuyer sur les valeurs par défaut
> **Mission.** Insérer pour Lina une commande `EX18-LINA`, **sans** indiquer la date ni le statut. Vérifier les deux valeurs générées.
>
> **Tests.** Une commande `EX18-LINA` liée à Lina ; `Statut` vaut `Brouillon` ; `DateCommande` correspond à la date de création.
>
> > [!tip]- Indice
> > Retrouve Lina par `Email`, puis `INSERT ... SELECT` en omettant volontairement les colonnes avec `DEFAULT`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > INSERT INTO dbo.Commande (NumeroCommande, ClientID)
> > SELECT N'EX18-LINA', c.ClientID
> > FROM dbo.Client AS c
> > WHERE c.Email = N'lina.chen@example.test'
> >   AND NOT EXISTS (
> >       SELECT 1 FROM dbo.Commande
> >       WHERE NumeroCommande = N'EX18-LINA'
> >   );
> > SELECT co.NumeroCommande, cl.Email, co.DateCommande, co.Statut
> > FROM dbo.Commande AS co
> > INNER JOIN dbo.Client AS cl ON cl.ClientID = co.ClientID
> > WHERE co.NumeroCommande = N'EX18-LINA';
> > ```
> >
> > `NumeroCommande` identifie la commande dans les tests, tandis que le client provient d'une FK réelle. Le défaut de `Statut` produit `Brouillon` et celui de `DateCommande` produit la date du serveur **au moment du premier INSERT réussi**. Une seconde exécution n'actualise pas automatiquement cette date, puisque la ligne existe déjà.
> [!question]- Atelier 18.4 — Ajouter un produit et contrôler sa référence
> **Mission.** Ajouter un casque `CASQ-018`, libellé `Casque USB`, prix catalogue 49,90. Laisser `Actif` à sa valeur par défaut et rendre l’insertion reproductible.
>
> **Tests.** Une référence `CASQ-018` unique ; prix 49,90 ; indicateur actif 1 ; aucun ID supposé.
>
> > [!tip]- Indice
> > Le champ `Reference` est déjà `UNIQUE`. Cherche sa présence avant l’INSERT.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > INSERT INTO dbo.Produit (Reference, Libelle, PrixCatalogue)
> > SELECT N'CASQ-018', N'Casque USB', 49.90
> > WHERE NOT EXISTS (
> >     SELECT 1 FROM dbo.Produit
> >     WHERE Reference = N'CASQ-018'
> > );
> > SELECT ProduitID, Reference, Libelle, PrixCatalogue, Actif
> > FROM dbo.Produit
> > WHERE Reference = N'CASQ-018';
> > ```
> >
> > L'unicité sur la référence protège les doublons. Le prix est une valeur `decimal(10,2)` ; il ne doit pas être écrit entre guillemets comme s'il s'agissait d'un texte métier. Le défaut `Actif` s'applique parce que la colonne n'apparaît pas dans la liste d'insertion.
> [!question]- Atelier 18.5 — Créer une commande liée au bon client
> **Mission.** Créer `EX18-NORA` au 15 janvier 2026, statut `Confirmee`, pour Nora insérée en 18.1. Retrouver `ClientID` sans deviner l’identifiant généré.
>
> **Tests.** Une commande avec `NumeroCommande = EX18-NORA` et `Email = nora.petit@example.test` ; pas de commande orpheline.
>
> > [!tip]- Indice
> > `INSERT ... SELECT` part de `dbo.Client` et filtre l’e-mail unique.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > INSERT INTO dbo.Commande
> >     (NumeroCommande, ClientID, DateCommande, Statut)
> > SELECT N'EX18-NORA', c.ClientID, '20260115', N'Confirmee'
> > FROM dbo.Client AS c
> > WHERE c.Email = N'nora.petit@example.test'
> >   AND NOT EXISTS (
> >       SELECT 1 FROM dbo.Commande
> >       WHERE NumeroCommande = N'EX18-NORA'
> >   );
> > SELECT co.NumeroCommande, cl.Email, co.DateCommande, co.Statut
> > FROM dbo.Commande AS co
> > INNER JOIN dbo.Client AS cl ON cl.ClientID = co.ClientID
> > WHERE co.NumeroCommande = N'EX18-NORA';
> > ```
> >
> > La date littérale `20260115` évite les ambiguïtés de format jour/mois. La clé du client est résolue au moment de la sélection, et la FK impose son existence. Si l'atelier 18.1 n'a pas été exécuté, le `SELECT` ne produit pas de ligne : la commande ne sera pas créée, ce qui signale un prérequis manquant.
> [!question]- Atelier 18.6 — Ajouter une ligne sans multiplier les combinaisons
> **Mission.** Ajouter à `EX18-NORA` un casque `CASQ-018` en quantité 2, à 49,90 par unité. Conserver ces références métier pour retrouver les deux identifiants techniques.
>
> **Tests.** Une seule paire commande-produit ; `Quantite = 2` ; `PrixUnitaire = 49.90` ; montant 99,80.
>
> > [!tip]- Indice
> > Partir de la commande et du produit filtrés par leurs clés `UNIQUE`, puis tester l’absence de la paire dans `LigneCommande`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > INSERT INTO dbo.LigneCommande
> >     (CommandeID, ProduitID, Quantite, PrixUnitaire)
> > SELECT co.CommandeID, p.ProduitID, 2, 49.90
> > FROM dbo.Commande AS co
> > CROSS JOIN dbo.Produit AS p
> > WHERE co.NumeroCommande = N'EX18-NORA'
> >   AND p.Reference = N'CASQ-018'
> >   AND NOT EXISTS (
> >       SELECT 1 FROM dbo.LigneCommande AS l
> >       WHERE l.CommandeID = co.CommandeID
> >         AND l.ProduitID = p.ProduitID
> >   );
> > SELECT co.NumeroCommande, p.Reference, l.Quantite,
> >        l.PrixUnitaire, l.Quantite * l.PrixUnitaire AS MontantLigne
> > FROM dbo.LigneCommande AS l
> > INNER JOIN dbo.Commande AS co ON co.CommandeID = l.CommandeID
> > INNER JOIN dbo.Produit AS p ON p.ProduitID = l.ProduitID
> > WHERE co.NumeroCommande = N'EX18-NORA'
> >   AND p.Reference = N'CASQ-018';
> > ```
> >
> > La paire ne peut être créée qu'une fois grâce à la PK composée, et les FKs interdisent de référencer une commande ou un produit inexistant. Le `CROSS JOIN` reste maîtrisé ici parce que le filtre sur chaque clé métier est unique. Le montant de la ligne est `2 × 49,90 = 99,80` ; ce n'est pas nécessairement le montant total de la commande s'il existe d'autres lignes.
> [!question]- Atelier 18.7 — Constater le refus d’une quantité invalide
> **Mission.** Essayer **uniquement dans le laboratoire** une quantité négative sur une nouvelle paire (`EX18-NORA`, `CLAV-001`). Identifier la contrainte qui refuse l’écriture et vérifier qu’aucune ligne négative n’a été créée.
>
> **Tests.** Erreur attendue pour `CHECK (Quantite > 0)` ; le contrôle final retourne zéro ligne de quantité négative. Ne jamais désactiver la contrainte.
>
> > [!tip]- Indice
> > Une instruction `INSERT` refusée ne devient pas un `SELECT` réussi. Lis le nom de contrainte dans le message de SQL Server.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > -- TEST NÉGATIF : exécuter séparément, une erreur est ATTENDUE.
> > INSERT INTO dbo.LigneCommande
> >     (CommandeID, ProduitID, Quantite, PrixUnitaire)
> > SELECT co.CommandeID, p.ProduitID, -2, 39.90
> > FROM dbo.Commande AS co
> > CROSS JOIN dbo.Produit AS p
> > WHERE co.NumeroCommande = N'EX18-NORA'
> >   AND p.Reference = N'CLAV-001';
> > -- Contrôle à exécuter APRÈS avoir constaté l'erreur :
> > SELECT COUNT(*) AS LignesInvalides
> > FROM dbo.LigneCommande
> > WHERE Quantite <= 0;
> > ```
> >
> > Le moteur doit refuser la quantité négative sur `CK_LigneCommande_Quantite`. L'instruction d'insertion correspondante n'ajoute aucune ligne. Le compteur de quantités invalides est donc `0` si les contraintes sont bien présentes. Une requête invalide est un test d'intégrité volontaire, et **ne constitue pas un moyen d'insérer une « correction »**.
> [!question]- Atelier 18.8 — Copier des lignes filtrées avec INSERT SELECT
> **Mission.** Créer une table d’atelier `dbo.Ex18_Selection` avec `Reference` unique et `Prix`; y copier les références de produits du laboratoire dont le prix catalogue est strictement inférieur à 50. Éviter les doublons à la relance.
>
> **Tests.** Chaque référence sélectionnée existe dans `dbo.Produit`, son prix est inférieur à 50 ; pas de doublon entre deux chargements.
>
> > [!tip]- Indice
> > `INSERT ... SELECT` conserve une projection de colonnes ; ajoute `NOT EXISTS` corrélé sur la référence cible.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > IF OBJECT_ID(N'dbo.Ex18_Selection', N'U') IS NULL
> > BEGIN
> >     CREATE TABLE dbo.Ex18_Selection (
> >         Reference nvarchar(30) NOT NULL,
> >         Prix decimal(10,2) NOT NULL,
> >         CONSTRAINT PK_Ex18_Selection PRIMARY KEY (Reference)
> >     );
> > END;
> > INSERT INTO dbo.Ex18_Selection (Reference, Prix)
> > SELECT p.Reference, p.PrixCatalogue
> > FROM dbo.Produit AS p
> > WHERE p.PrixCatalogue < 50
> >   AND NOT EXISTS (
> >       SELECT 1 FROM dbo.Ex18_Selection AS s
> >       WHERE s.Reference = p.Reference
> >   );
> > SELECT Reference, Prix
> > FROM dbo.Ex18_Selection
> > ORDER BY Reference;
> > ```
> >
> > La PK sur la référence cible évite les doublons ; le `NOT EXISTS` limite les erreurs de relance séquentielle. Le prix copié est celui du catalogue au moment du chargement, et ne se synchronisera **pas** automatiquement si `Produit.PrixCatalogue` change. Ce résultat est un instantané pédagogique, pas une vue actualisée.
> [!question]- Atelier 18.9 — Contrôler les montants des commandes de démonstration
> **Mission.** À partir des données `COM-001` et `COM-002` du script 33, afficher numéro, nombre de références, quantité totale et montant calculé. Vérifier **99,30** pour `COM-001` et **149,00** pour `COM-002` tant que ces lignes n’ont pas été modifiées.
>
> **Tests.** Deux lignes de synthèse, trois lignes de détail derrière ; ne pas compter le prix catalogue à la place du prix historique.
>
> > [!tip]- Indice
> > Utilise les jointures connues et `SUM(Quantite * PrixUnitaire)` groupé par numéro de commande.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > SELECT co.NumeroCommande,
> >        COUNT(*) AS ReferencesDifferentes,
> >        SUM(l.Quantite) AS QuantiteTotale,
> >        SUM(l.Quantite * l.PrixUnitaire) AS MontantCommande
> > FROM dbo.Commande AS co
> > INNER JOIN dbo.LigneCommande AS l
> >     ON l.CommandeID = co.CommandeID
> > WHERE co.NumeroCommande IN (N'COM-001', N'COM-002')
> > GROUP BY co.NumeroCommande
> > ORDER BY co.NumeroCommande;
> > ```
> >
> > Dans la base de démonstration **non modifiée**, `COM-001` a 2 références et 3 unités : `2 × 39,90 + 1 × 19,50 = 99,30`. `COM-002` a 1 référence et 1 unité : `149,00`. `COUNT(*)` mesure ici les **lignes de commande**, pas les unités ; `SUM(Quantite)` additionne les unités. Ces montants viennent de notre jeu de données artificiel déterministe, pas d'AdventureWorks.

## Avant le fil rouge : une petite recette

1. `DB_NAME()` renvoie `LBD_GestionCommerciale` ; jamais AdventureWorks.
2. La structure contient quatre tables et trois relations FK.
3. Les clients et produits de référence sont identifiés par leurs valeurs métier uniques.
4. `COM-001` et `COM-002` existent ; les trois lignes attendues sont présentes.
5. Les montants de démonstration sont calculés à partir de `PrixUnitaire` historique.
6. Le test négatif 18.7 est refusé ; aucune quantité invalide n'est insérée.

**À réaliser ensuite :** [[Étape 10 - Charger un jeu de commandes controle|jalon 10 — charger et contrôler le jeu de commandes]]. Le [[Chapitre 19 - Modifier et supprimer des données sans accident|chapitre 19]] introduit ensuite les modifications et suppressions ciblées ; le [[Chapitre 21 - Sécuriser les opérations avec les transactions|chapitre 21]] expliquera les transactions.

- [ ] **Chapitre 18 validé** : neuf ateliers réalisés, données de référence contrôlées, contraintes respectées. #suivi-sql-server-lbd

[[Chapitre 17 - Créer une base des tables et des contraintes|← Chapitre 17]] · [[Étape 10 - Charger un jeu de commandes controle|Jalon 10]] · [[Chapitre 19 - Modifier et supprimer des données sans accident|Chapitre suivant →]] · [[01 - Tableau de bord|Progression]]
