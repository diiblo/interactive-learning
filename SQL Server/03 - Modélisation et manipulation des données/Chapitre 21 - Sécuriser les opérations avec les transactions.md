---
title: "Chapitre 21 — Sécuriser les opérations avec les transactions"
type: chapitre
parcours: sql-server-lbd
partie: 3
ordre: 21
obligatoire: true
tags: [sql-server, modelisation, laboratoire, transactions]
---

# Chapitre 21 — Sécuriser les opérations avec les transactions

> [!info] Navigation
> [[Chapitre 20 - Faire évoluer le schéma et créer des vues|← Chapitre 20]] · [[00 - Sommaire de la modélisation et des manipulations|Sommaire de la partie 3]] · [[01 - Tableau de bord|Progression]]

**Mission métier :** faire en sorte qu'une opération commerciale composée de plusieurs écritures aboutisse entièrement ou soit annulée entièrement. Une commande enregistrée sans ses lignes — ou des lignes enregistrées sans commande — représente un échec de cohérence, même si toutes les requêtes SQL sont syntaxiquement correctes.

**Prérequis :** chapitres 16–20 et laboratoire initialisé (`31`–`33`). Tu sais désormais insérer, mettre à jour, supprimer et contrôler des données.

**Compétences :** comprendre les propriétés ACID, gérer une transaction explicite avec `BEGIN TRANSACTION`, `COMMIT` et `ROLLBACK`, vérifier la visibilité du changement, lire `@@TRANCOUNT` et `XACT_STATE()`, comprendre le modèle `TRY...CATCH` avec `SET XACT_ABORT ON` sans exiger de l'écrire seul (il sera repris en profondeur aux chapitres 23 et 26).

> [!danger] Une transaction n'est pas une sauvegarde
> Une transaction permet d'annuler **des changements encore non validés**. Après `COMMIT`, un simple `ROLLBACK` ultérieur ne les annule pas. Pour retrouver un état validé plus ancien, il faut une stratégie de restauration, correction ou opération compensatoire distincte. Les ateliers utilisent les tables de test `Ex19_*` ; exécute d'abord le script `37`, qui les réinitialise.

## 1. Le problème : deux écritures pour une action métier

Quand on crée une commande, on effectue normalement au moins deux opérations : insérer l'en-tête dans `Commande`, puis insérer ses lignes dans `LigneCommande`. Si la deuxième écriture échoue (produit inexistant, quantité interdite), une première écriture déjà validée laisserait une commande incomplète.

Nous voulons que la règle métier soit simple : **soit la commande et ses lignes sont enregistrées, soit aucune de ces nouvelles lignes ne persiste**.

SQL Server exécute généralement une instruction autonome en mode **autocommit** : si elle réussit, ses modifications sont validées automatiquement, sauf lorsqu'une transaction explicite ou un autre mode de transaction est actif. Une séquence de trois `INSERT` n'est donc **pas automatiquement** une unité indivisible. C'est l'utilité de `BEGIN TRANSACTION`.

## 2. Les quatre propriétés ACID, sans jargon inutile

| Propriété | Signification dans notre application |
|---|---|
| **Atomicité** | La commande et ses lignes réussissent ensemble, ou elles sont annulées ensemble. |
| **Cohérence** | Les contraintes et règles imposées à la base sont préservées à l'issue de la transaction. |
| **Isolation** | Les transactions concurrentes ne se comportent pas comme de simples scripts exécutés chacun sans coordination ; la visibilité dépend du niveau d'isolation. |
| **Durabilité** | Une transaction validée est enregistrée durablement selon les garanties du moteur et sa configuration. |

La transaction ne corrige pas une **mauvaise règle métier** : si ton `WHERE` choisit le mauvais produit, SQL Server peut committer une modification cohérente pour les contraintes, mais incorrecte pour ton intention. D'où l'intérêt de vérifier les cibles **avant** le `COMMIT`.

## 3. Première transaction : observer puis annuler

```sql
USE [LBD_GestionCommerciale];

SELECT Reference, PrixCatalogue
FROM dbo.Ex19_Produit
WHERE Reference = N'CLAV-001';

BEGIN TRANSACTION;
    UPDATE dbo.Ex19_Produit
    SET PrixCatalogue = 100.00
    WHERE Reference = N'CLAV-001';

    SELECT Reference, PrixCatalogue
    FROM dbo.Ex19_Produit
    WHERE Reference = N'CLAV-001';
ROLLBACK TRANSACTION;

SELECT Reference, PrixCatalogue
FROM dbo.Ex19_Produit
WHERE Reference = N'CLAV-001';
```

Pendant la transaction, **ta session** observe le nouveau prix, soit 100,00. Après `ROLLBACK`, elle retrouve le prix d'avant cette transaction (39,90 après réinitialisation par le script `37`). D'autres sessions peuvent être bloquées ou voir un état différent selon l'isolation ; ne tire pas de conclusion sur leur visibilité depuis ce seul exemple.

### La différence entre `COMMIT` et `ROLLBACK`

- `COMMIT TRANSACTION` : valide les changements de la transaction. Tu dois avoir décidé qu'ils sont corrects.
- `ROLLBACK TRANSACTION` : annule les changements en attente dans la transaction concernée. C'est un outil de test et de récupération avant validation.
- `BEGIN TRANSACTION` : commence l'unité de travail. Si tu oublies de la terminer, tu peux garder des verrous et gêner les autres sessions.

Une transaction laissée ouverte dans SSMS est un incident de laboratoire à résoudre, pas une façon de conserver une sauvegarde de travail. **Termine toujours par `COMMIT` ou `ROLLBACK`.**

## 4. Deux écritures dans une même transaction

```sql
BEGIN TRANSACTION;
    UPDATE dbo.Ex19_Produit
    SET Actif = 0
    WHERE Reference = N'CASQ-004';

    UPDATE dbo.Ex19_Produit
    SET PrixCatalogue = 48.00
    WHERE Reference = N'CLAV-001';

    SELECT Reference, PrixCatalogue, Actif
    FROM dbo.Ex19_Produit
    WHERE Reference IN (N'CASQ-004', N'CLAV-001');
ROLLBACK TRANSACTION;
```

Les deux modifications sont annulées ensemble. Remplacer le dernier mot par `COMMIT` les rend persistantes après la transaction. Cette propriété est précieuse quand plusieurs tables sont impliquées ; une opération commerciale ne devrait pas laisser la moitié de ses données mises à jour.

## 5. Ce que montrent `@@TRANCOUNT` et `XACT_STATE()`

```sql
SELECT @@TRANCOUNT AS NombreTransactionsActives,
       XACT_STATE() AS EtatTransaction;
```

En l'absence de transaction utilisateur active, `@@TRANCOUNT` vaut zéro et `XACT_STATE()` vaut zéro. Dans une transaction explicite valide, `XACT_STATE()` vaut 1. En cas de certaines erreurs, l'état peut passer à -1 : la transaction est **non validable**, et la seule sortie correcte est alors un `ROLLBACK`.

**Attention :** `@@TRANCOUNT` compte les ouvertures de transaction imbriquées au niveau de la session ; ce n'est pas le nombre de transactions indépendamment validables. Un `COMMIT` interne ne garantit pas que toutes les écritures sont durablement validées tant que la transaction externe n'est pas terminée. **Nous évitons ici les transactions imbriquées.**

## 6. Que se passe-t-il en cas d'erreur ?

Le schéma contient des contraintes FK et `CHECK`. Une erreur dans un script composé ne signifie pas toujours que toutes les autres instructions ont déjà été annulées : le comportement dépend du type d'erreur et de la configuration. Pour les écritures plus sérieuses, SQL Server propose `SET XACT_ABORT ON`, les blocs `TRY...CATCH` et l'inspection de `XACT_STATE()`.

Voici un **modèle fourni**, à comprendre et à réutiliser tel quel dans le laboratoire ; **il n'est pas demandé de maîtriser seul `IF` ou `TRY...CATCH` avant leurs chapitres dédiés**.

```sql
USE [LBD_GestionCommerciale];
SET XACT_ABORT ON;

BEGIN TRY
    BEGIN TRANSACTION;

    UPDATE dbo.Ex19_Produit
    SET PrixCatalogue = 45.00
    WHERE Reference = N'CLAV-001';

    -- Produit 999999 absent : violation volontaire de la FK.
    INSERT INTO dbo.Ex19_Reservation
        (ReservationID, ProduitID)
    VALUES (900, 999999);

    COMMIT TRANSACTION;
END TRY
BEGIN CATCH
    IF XACT_STATE() <> 0
        ROLLBACK TRANSACTION;

    SELECT ERROR_NUMBER() AS CodeErreur,
           ERROR_MESSAGE() AS MessageErreur;
END CATCH;
```

Avec la FK préparée par `37`, l'insertion de la réservation invalide échoue ; le bloc `CATCH` annule la transaction encore active. **Le changement de prix est annulé également**. Le `COMMIT` n'est pas atteint. Dans le cadre du cours, une erreur attendue est une information à interpréter ; sur une vraie application, on utilise `THROW` pour retransmettre l'erreur après nettoyage, sans faire croire au traitement appelant que tout a réussi.

`SET XACT_ABORT ON` aide à empêcher des validations partielles après certaines erreurs d'exécution, mais **ce n'est pas une protection contre une requête métier incorrecte**. Le retour à l'état précédent ne protège que les opérations appartenant réellement à la transaction en cours. Les erreurs de compilation ne sont pas toutes couvertes par ce mécanisme.

## 7. Isolation et concurrence : savoir qu'elles existent

Deux personnes peuvent modifier la même table. La transaction aide à traiter les modifications comme une unité, mais elle n'explique pas à elle seule qui peut voir quoi. SQL Server propose plusieurs **niveaux d'isolation** avec des garanties et coûts différents. Par défaut, `READ COMMITTED` joue un rôle important, mais son comportement précis dépend notamment de l'option de base `READ_COMMITTED_SNAPSHOT`.

**Ce chapitre n'introduit ni `NOLOCK` ni les réglages avancés d'isolation comme raccourci.** En particulier, `NOLOCK` peut produire des lectures non fiables et n'est pas une solution universelle aux blocages. Les plans d'exécution, les index et la concurrence seront approfondis dans les pratiques professionnelles.

## 8. Un scénario complet de validation

Pour enregistrer une nouvelle commande de test, tu dois contrôler les parents, démarrer une transaction, créer l'en-tête, créer les lignes en retrouvant les identifiants par leurs clés métier, vérifier le total, puis valider. Le **script `44 - Fil rouge commande transactionnelle.sql` fournit l'enveloppe professionnelle** (`TRY...CATCH`, vérifications et rejet d'une situation incohérente). Ton travail est de comprendre chaque branche et de prouver le résultat, sans avoir à inventer tout le traitement d'erreur avant le chapitre 26.

Pour l'instant, l'atelier guidé se déroule sur `Ex19_*` : la logique de `ROLLBACK` est déjà observable sans risquer une commande métier.

## 9. Exercices progressifs
> [!question]- Atelier 21.1 — Lire l’état initial de la session
> **Mission.** Exécute un contrôle du nombre de transactions et de l’état transactionnel avant de commencer une opération.
>
> **Résultat et contrôles.** Dans une session propre : deux zéros. Si ce n’est pas le cas, n’exécute pas de nouveaux essais avant de comprendre la transaction ouverte.
>
> > [!tip]- Indice
> > `@@TRANCOUNT` et `XACT_STATE()` sont deux outils de diagnostic complémentaires.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > SELECT @@TRANCOUNT AS TransactionsOuvertes,
> >        XACT_STATE() AS Etat;
> > ```
> >
> > Le zéro indique l’absence de transaction utilisateur ouverte dans cette session. Si le résultat diffère, ne fais pas de `COMMIT` aveugle sur une transaction dont tu ignores l’origine.

> [!question]- Atelier 21.2 — Annuler une correction de prix
> **Mission.** Après réinitialisation `37`, augmente provisoirement le prix du clavier à 100,00, puis annule.
>
> **Résultat et contrôles.** À l’intérieur : 100,00. Après `ROLLBACK` : 39,90. La requête finale démontre l’absence de changement persistant.
>
> > [!tip]- Indice
> > Encadre le `UPDATE` avec `BEGIN TRANSACTION` puis `ROLLBACK TRANSACTION`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > BEGIN TRANSACTION;
> > UPDATE dbo.Ex19_Produit
> > SET PrixCatalogue = 100.00
> > WHERE Reference = N'CLAV-001';
> > SELECT Reference, PrixCatalogue
> > FROM dbo.Ex19_Produit WHERE Reference = N'CLAV-001';
> > ROLLBACK TRANSACTION;
> > SELECT Reference, PrixCatalogue
> > FROM dbo.Ex19_Produit WHERE Reference = N'CLAV-001';
> > ```
> >
> > Le `ROLLBACK` annule **cette** mise à jour non validée. Les valeurs initiales sont connues car le script `37` recharge le bac juste avant l’essai.

> [!question]- Atelier 21.3 — Valider une correction durable
> **Mission.** Sur le bac réinitialisé, fixe définitivement le prix de `SOUR-002` à 22,00 au moyen d’une transaction.
>
> **Résultat et contrôles.** Après `COMMIT`, une nouvelle lecture montre 22,00. Il n’y a aucune transaction ouverte dans la session.
>
> > [!tip]- Indice
> > Utilise une valeur absolue et termine explicitement l’unité par `COMMIT`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > BEGIN TRANSACTION;
> > UPDATE dbo.Ex19_Produit
> > SET PrixCatalogue = 22.00
> > WHERE Reference = N'SOUR-002';
> > COMMIT TRANSACTION;
> > SELECT Reference, PrixCatalogue
> > FROM dbo.Ex19_Produit WHERE Reference = N'SOUR-002';
> > SELECT @@TRANCOUNT AS TransactionsOuvertes;
> > ```
> >
> > `COMMIT` confirme l’écriture. Une lecture après la validation démontre la persistance ; un `ROLLBACK` écrit dans une nouvelle fenêtre ne pourrait plus annuler cette transaction validée.

> [!question]- Atelier 21.4 — Annuler deux changements ensemble
> **Mission.** Après le script `37`, désactive le casque et change le prix du clavier, puis annule les deux actions dans une seule transaction.
>
> **Résultat et contrôles.** Après annulation, casque actif (1), clavier 39,90. La transaction ne laisse aucun changement sur ces deux lignes.
>
> > [!tip]- Indice
> > Les deux `UPDATE` doivent être entre les mêmes `BEGIN` et `ROLLBACK`.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > BEGIN TRANSACTION;
> > UPDATE dbo.Ex19_Produit SET Actif = 0
> > WHERE Reference = N'CASQ-004';
> > UPDATE dbo.Ex19_Produit SET PrixCatalogue = 50.00
> > WHERE Reference = N'CLAV-001';
> > ROLLBACK TRANSACTION;
> > SELECT Reference, PrixCatalogue, Actif
> > FROM dbo.Ex19_Produit
> > WHERE Reference IN (N'CASQ-004', N'CLAV-001')
> > ORDER BY Reference;
> > ```
> >
> > L’atomicité rend possible un retour cohérent même quand plusieurs lignes, voire plusieurs tables, ont été touchées. Ce cas sans erreur permet de se concentrer sur la frontière transactionnelle.

> [!question]- Atelier 21.5 — Valider deux modifications liées
> **Mission.** Après réinitialisation, réalise ces deux mêmes modifications, mais valide l’ensemble.
>
> **Résultat et contrôles.** Casque inactif et clavier à 50,00. Les deux décisions sont durables à l’issue de `COMMIT`.
>
> > [!tip]- Indice
> > La seule différence essentielle avec l’atelier précédent est la dernière instruction.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > BEGIN TRANSACTION;
> > UPDATE dbo.Ex19_Produit SET Actif = 0
> > WHERE Reference = N'CASQ-004';
> > UPDATE dbo.Ex19_Produit SET PrixCatalogue = 50.00
> > WHERE Reference = N'CLAV-001';
> > COMMIT TRANSACTION;
> > SELECT Reference, PrixCatalogue, Actif
> > FROM dbo.Ex19_Produit
> > WHERE Reference IN (N'CASQ-004', N'CLAV-001')
> > ORDER BY Reference;
> > ```
> >
> > Le `COMMIT` valide les deux changements de la même transaction. Si l’un des deux changements est une mauvaise décision métier, la transaction n’y remédie pas : il fallait examiner les lignes avant de la valider.

> [!question]- Atelier 21.6 — Observer le compteur pendant une transaction
> **Mission.** Dans une session propre, ouvre une transaction, observe `@@TRANCOUNT` et `XACT_STATE()`, puis annule et observe de nouveau.
>
> **Résultat et contrôles.** Pendant : compteur 1 et état 1 ; après annulation : compteur 0 et état 0.
>
> > [!tip]- Indice
> > Aucune écriture n’est nécessaire pour ouvrir une transaction explicite.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > BEGIN TRANSACTION;
> > SELECT @@TRANCOUNT AS Pendant, XACT_STATE() AS EtatPendant;
> > ROLLBACK TRANSACTION;
> > SELECT @@TRANCOUNT AS Apres, XACT_STATE() AS EtatApres;
> > ```
> >
> > Ce contrôle rend visible le cycle d’une transaction même vide. Il montre pourquoi il ne faut pas laisser des transactions ouvertes en SSMS après les ateliers.

> [!question]- Atelier 21.7 — Tester un échec atomique avec un modèle fourni
> **Mission.** Exécute après le script `37` le modèle `TRY...CATCH` montré dans le cours, avec la réservation portant sur le produit inexistant 999999. Contrôle le prix du clavier ensuite.
>
> **Résultat et contrôles.** Une erreur de FK est signalée et le prix du clavier reste 39,90. La transaction se termine à zéro.
>
> > [!tip]- Indice
> > Le bloc de gestion d’erreur est **fourni** ; ne le réécris pas seul avant le chapitre 26. Le point de preuve est la lecture après l’échec.
>
> > [!success]- Corrigé expliqué
> > ```sql
> > USE [LBD_GestionCommerciale];
> > SET XACT_ABORT ON;
> > BEGIN TRY
> >     BEGIN TRANSACTION;
> >     UPDATE dbo.Ex19_Produit SET PrixCatalogue = 45.00
> >     WHERE Reference = N'CLAV-001';
> >     INSERT INTO dbo.Ex19_Reservation (ReservationID, ProduitID)
> >     VALUES (900, 999999);
> >     COMMIT TRANSACTION;
> > END TRY
> > BEGIN CATCH
> >     IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
> >     SELECT ERROR_NUMBER() AS CodeErreur;
> > END CATCH;
> > SELECT Reference, PrixCatalogue
> > FROM dbo.Ex19_Produit WHERE Reference = N'CLAV-001';
> > SELECT @@TRANCOUNT AS TransactionsOuvertes;
> > ```
> >
> > La FK empêche la réservation orpheline. Grâce au `ROLLBACK` de l’enveloppe fournie, la correction de prix du même lot est aussi annulée. Un flux `OUTPUT` ou un message partiel ne ferait pas foi : on vérifie l’état final.

> [!question]- Atelier 21.8 — Contrôler les commandes historiques
> **Mission.** Après les exercices, vérifie que les commandes `COM-001` et `COM-002` et leurs prix historiques n’ont pas changé.
>
> **Résultat et contrôles.** Sur le chargement initial conservé : 99,30 et 149,00. Un montant différent signale un changement antérieur à investiguer, pas nécessairement un défaut de la transaction courante.
>
> > [!tip]- Indice
> > Appuie-toi sur la vue du chapitre 20 pour lire une ligne par commande.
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
> > La vérification s’appuie sur le **prix historique des lignes** et non sur le catalogue, qui a pu évoluer. Ce contrôle est une recette de non-régression qui accompagnera aussi le jalon 13.

## 10. Une checklist avant de valider une transaction

- J'ai vérifié que je suis dans `LBD_GestionCommerciale`.
- J'ai sélectionné précisément les lignes que je veux modifier.
- Je sais quelles instructions appartiennent à la même unité métier.
- Je sais quelle requête prouve que le résultat est complet.
- En cas d'échec, je peux expliquer pourquoi la transaction n'est pas validée.
- Je sais si la transaction est encore ouverte dans SSMS.

Le chapitre 21 clôt la partie **Modélisation et manipulation**. Les variables, conditions procédurales, procédures stockées et gestion approfondie des erreurs appartiennent à la partie 4. Il est donc normal que le script de sécurisation professionnelle soit **fourni**, plutôt que demandé à rédiger entièrement à ce stade.

**À réaliser ensuite :** [[Étape 13 - Enregistrer une commande atomiquement|jalon 13 — enregistrer une commande et ses lignes comme une seule unité]], puis, si tu le souhaites, [[Projet 07 - Gerer un panier transactionnel|projet 07 facultatif]].

- [ ] **Chapitre 21 validé** : huit ateliers réalisés, différence commit/rollback prouvée et transaction d'erreur vérifiée sur le bac. #suivi-sql-server-lbd

[[Chapitre 20 - Faire évoluer le schéma et créer des vues|← Chapitre 20]] · [[Étape 13 - Enregistrer une commande atomiquement|Jalon 13]] · [[01 - Tableau de bord|Progression]]

[[Chapitre 22 - Déclarer et utiliser des variables T-SQL|Poursuivre au chapitre 22 →]]
