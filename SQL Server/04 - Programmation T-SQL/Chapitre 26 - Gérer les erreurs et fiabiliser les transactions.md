---
title: "Chapitre 26 — Gérer les erreurs et fiabiliser les transactions"
type: chapitre
parcours: sql-server-lbd
partie: 4
ordre: 26
obligatoire: true
tags: [sql-server, t-sql, programmation, erreurs]
---

# Chapitre 26 — Gérer les erreurs et fiabiliser les transactions

> [!info] Navigation
> [[Chapitre 25 - Écrire des fonctions scalaires et tabulaires|← Chapitre 25]] · [[00 - Sommaire de la programmation T-SQL|Sommaire partie 4]] · [[01 - Tableau de bord|Progression]] · [[Chapitre 27 - Comprendre et tester les triggers DML|Chapitre suivant →]]

**Mission métier :** un incident sur une commande ne doit jamais laisser une moitié d'opération validée. Nous allons observer des échecs, mesurer l'état réel d'une transaction et écrire des mécanismes sûrs de retour arrière.

**Prérequis :** chapitres 17 (contraintes), 19 (UPDATE), 21 (transactions), 23 (IF), 24 (procédures). Les essais se déroulent uniquement sur des objets `Ex26_...` ou des numéros réservés. **Ne pas tester sur AdventureWorks2025.**

**Objectifs :** `TRY...CATCH`, `ERROR_*`, `THROW`, `SET XACT_ABORT ON`, `XACT_STATE()` et stratégie transactionnelle explicite.

## 1. Pourquoi une transaction seule ne suffit pas

Au chapitre 21, tu as appris que `BEGIN TRANSACTION` ouvre une unité logique de travail et que `COMMIT` ou `ROLLBACK` la termine. Mais un traitement professionnel peut échouer **entre** deux écritures : une référence produit n'existe plus, une contrainte `CHECK` est violée ou le serveur renvoie une erreur. Il faut donc construire un chemin d'échec contrôlé, et non supposer que toutes les instructions réussiront.

Prenons deux comptes d'essai : A possède `100,00`, B possède `50,00`. Transférer `20,00` signifie **à la fois** débiter A de 20 et créditer B de 20. Si le crédit échoue après le débit, les deux changements doivent disparaître. C'est l'**atomicité** ; l'isolement et la durabilité relèvent aussi du moteur SQL Server et de sa configuration.

> [!warning] Laboratoire isolé
> Le script **58** crée `dbo.Ex26_Solde` (comptes fictifs) dans **LBD_GestionCommerciale**. Les tests de ce cours sont encapsulés dans une transaction qui se termine par `ROLLBACK`, même lorsqu'ils réussissent. Ils ne touchent ni `AdventureWorks2025` ni les commandes `COM-001` / `COM-002`. Ne réutilise pas les noms `Ex26_...` dans une base de production.

## 2. TRY...CATCH : capturer une erreur d'exécution

```sql
BEGIN TRY
    SELECT 10 / 0 AS CalculImpossible;
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS NumeroErreur,
           ERROR_MESSAGE() AS MessageErreur,
           ERROR_LINE() AS LigneErreur;
END CATCH;
```

`BEGIN TRY...END TRY` entoure l'instruction qui peut échouer. `BEGIN CATCH...END CATCH` décrit le chemin d'échec. `ERROR_NUMBER()`, `ERROR_MESSAGE()`, `ERROR_SEVERITY()`, `ERROR_STATE()`, `ERROR_PROCEDURE()` et `ERROR_LINE()` permettent de comprendre ce qui s'est produit. Certaines erreurs ne sont pas capturées au même niveau d'exécution, notamment certaines erreurs de compilation ou de résolution de noms ; **ne présente pas `TRY...CATCH` comme une garantie universelle**.

**Attention :** capturer une erreur sans la traiter peut la masquer au programme appelant. Une procédure appelée par une application doit généralement **annuler la transaction si nécessaire puis relancer l'erreur** avec `THROW;`.

## 3. THROW : produire et propager une erreur significative

```sql
DECLARE @Montant decimal(10,2) = -5.00;
BEGIN TRY
    IF @Montant <= 0
        THROW 50260, N'Le montant doit être strictement positif.', 1;
    SELECT N'Paiement recevable' AS Controle;
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS Code, ERROR_MESSAGE() AS Message;
END CATCH;
```

Avec trois arguments, `THROW` crée une erreur métier numérotée **à partir de 50000**. Sans argument, `THROW;` **relance l'erreur originale depuis un `CATCH`** en préservant son contexte. Ces deux usages sont différents. `RAISERROR` existe encore dans du code historique, mais cette formation privilégie `THROW` pour les nouveaux traitements et sa compatibilité avec `SET XACT_ABORT ON`.

## 4. XACT_STATE : savoir ce qu'il reste possible de faire

Après une erreur, regarder seulement `@@TRANCOUNT` ne suffit pas. Ce compteur indique s'il y a une transaction active ; il ne dit pas si elle est encore validable. `XACT_STATE()` retourne :

| Valeur | Signification | Action courante |
|---|---|---|
| `1` | Transaction active et encore validable | Après une erreur métier, choisir consciemment COMMIT ou ROLLBACK ; ici on préfère annuler |
| `0` | Aucune transaction active | Ne pas appeler `ROLLBACK` sans vérifier |
| `-1` | Transaction active **non validable** | Uniquement lectures et `ROLLBACK` ; pas de `COMMIT` |

```sql
SET XACT_ABORT ON;
BEGIN TRY
    BEGIN TRANSACTION;
    -- Les opérations métier viennent ici.
    COMMIT TRANSACTION;
END TRY
BEGIN CATCH
    IF XACT_STATE() <> 0
        ROLLBACK TRANSACTION;
    THROW;
END CATCH;
```

Avec `SET XACT_ABORT ON`, beaucoup d'erreurs d'exécution provoquent l'annulation complète ou rendent la transaction non validable. **Ce réglage ne transforme pas chaque erreur possible en le même comportement**. Le couple `XACT_STATE()` et `ROLLBACK` rend le chemin de sortie explicite. Après le `CATCH`, le `THROW;` informe l'appelant de l'échec, plutôt que de rendre un code de réussite trompeur.

> [!important] Portée de la transaction
> Une transaction est liée à la **connexion**, pas au simple fichier `.sql`. Évite d'exécuter seulement la moitié d'un script avec une transaction ouverte : les verrous pourraient rester actifs. Les laboratoires de cette partie expliquent leurs points d'arrêt, utilisent `ROLLBACK` dans les essais et contrôlent l'état avec `XACT_STATE()`.

## 5. Essai contrôlé : transfert qui sera annulé

Après exécution du script 58, tu disposes de deux comptes fictifs `EX26-A` et `EX26-B`.

```sql
USE [LBD_GestionCommerciale];
GO
SET XACT_ABORT ON;
BEGIN TRY
    BEGIN TRANSACTION;
    UPDATE dbo.Ex26_Solde SET Solde = Solde - 20.00 WHERE Code = N'EX26-A';
    UPDATE dbo.Ex26_Solde SET Solde = Solde + 20.00 WHERE Code = N'EX26-B';
    SELECT Code, Solde FROM dbo.Ex26_Solde ORDER BY Code;
    ROLLBACK TRANSACTION; -- essai uniquement : ne rien conserver
END TRY
BEGIN CATCH
    IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
    THROW;
END CATCH;
SELECT Code, Solde FROM dbo.Ex26_Solde ORDER BY Code;
```

La grille **à l'intérieur** de la transaction montre les soldes après transfert, si les comptes sont initialisés avec `100,00` et `50,00`. La grille **après** `ROLLBACK` restitue les soldes de départ. Si les comptes ont été modifiés par un autre exercice, retiens surtout **l'égalité avant/après**, et non des chiffres supposés éternels.

## 6. Tester une violation de contrainte sans casser le laboratoire

```sql
SET XACT_ABORT ON;
BEGIN TRY
    BEGIN TRANSACTION;
    UPDATE dbo.Ex26_Solde SET Solde = -1.00 WHERE Code = N'EX26-A';
    COMMIT TRANSACTION; -- non atteint si CHECK(Solde >= 0) rejette
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS NumeroErreur,
           XACT_STATE() AS EtatTransaction;
    IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
END CATCH;
```

La contrainte `CHECK` garantit une propriété **au niveau de la table** ; elle reste active même si le traitement appelant oublie de vérifier le solde. Le bloc `CATCH` est ici destiné à l'**observation pédagogique** ; dans une procédure réutilisée par une application, il faudrait relancer l'erreur après l'annulation.

## 7. Procédure transactionnelle : ordre de conception

Pour créer une procédure d'écriture robuste, adopte cet ordre : définir **les invariants métier** ; valider les entrées (montant positif, clés existantes) ; ouvrir la transaction juste avant les changements ; contrôler explicitement le nombre de lignes touchées (`@@ROWCOUNT`) ; valider ; sinon annuler ; et enfin **relancer l'erreur**. Le jalon 18 te demandera ce schéma sur une commande de test au préfixe réservé. Il ne faut jamais s'entraîner directement sur `COM-001` ou `COM-002`.

**Sources techniques :** [TRY...CATCH](https://learn.microsoft.com/fr-fr/sql/t-sql/language-elements/try-catch-transact-sql?view=sql-server-ver17) et [XACT_STATE](https://learn.microsoft.com/fr-fr/sql/t-sql/functions/xact-state-transact-sql?view=sql-server-ver17) (Microsoft Learn).

## Ateliers d’application

### Atelier 1 — Capturer une division impossible

> [!question]- Atelier 1 — Capturer une division impossible
> Déclenche volontairement une division par zéro dans un TRY et récupère numéro et message dans un CATCH.

**Résultat attendu :** Un code d’erreur non nul et un message de division par zéro ; aucune écriture.

> [!tip]- Indice pour l'atelier 1
> Les fonctions `ERROR_...()` ne sont pertinentes que dans le CATCH.

> [!success]- Corrigé expliqué — Atelier 1
> ```sql
> BEGIN TRY
>     SELECT 10 / 0 AS Quotient;
> END TRY
> BEGIN CATCH
>     SELECT ERROR_NUMBER() AS Code, ERROR_MESSAGE() AS Message;
> END CATCH;
> ```
>
> **Pourquoi :** Le CATCH transforme l’erreur en information diagnostique pour cet atelier ; dans une vraie procédure, il faudra éviter de la masquer.

### Atelier 2 — Détecter un montant invalide

> [!question]- Atelier 2 — Détecter un montant invalide
> À partir d’un montant -3, déclenche `THROW` avec un numéro métier 50261 et affiche le code capturé.

**Résultat attendu :** Une ligne de diagnostic avec Code = 50261.

> [!tip]- Indice pour l'atelier 2
> Un numéro pour `THROW` explicite est au moins 50000.

> [!success]- Corrigé expliqué — Atelier 2
> ```sql
> DECLARE @Montant decimal(10,2) = -3.00;
> BEGIN TRY
>     IF @Montant <= 0 THROW 50261, N'Montant strictement positif requis', 1;
> END TRY
> BEGIN CATCH
>     SELECT ERROR_NUMBER() AS Code;
> END CATCH;
> ```
>
> **Pourquoi :** La condition protège le contrat avant toute écriture et l’erreur 50261 reste identifiable.

### Atelier 3 — Observer l’état sans transaction

> [!question]- Atelier 3 — Observer l’état sans transaction
> Affiche `XACT_STATE()` et `@@TRANCOUNT` hors de toute transaction que tu aurais ouverte ; compare leurs rôles.

**Résultat attendu :** Dans une session neuve sans transaction active : Etat 0 et Niveau 0.

> [!tip]- Indice pour l'atelier 3
> Aucune transaction utilisateur ne doit être ouverte au moment de cet exercice.

> [!success]- Corrigé expliqué — Atelier 3
> ```sql
> SELECT XACT_STATE() AS Etat, @@TRANCOUNT AS Niveau;
> ```
>
> **Pourquoi :** `XACT_STATE()` indique validabilité et présence ; `@@TRANCOUNT` indique le nombre de BEGIN actifs.

### Atelier 4 — Lire les soldes sans les modifier

> [!question]- Atelier 4 — Lire les soldes sans les modifier
> Sélectionne les comptes fictifs du laboratoire et conserve leur état initial pour la comparaison de l’atelier 5.

**Résultat attendu :** Deux comptes sur laboratoire initial : A = 100,00 ; B = 50,00.

> [!tip]- Indice pour l'atelier 4
> Exécute d’abord le script 58.

> [!success]- Corrigé expliqué — Atelier 4
> ```sql
> SELECT Code, Solde
> FROM dbo.Ex26_Solde
> WHERE Code IN (N'EX26-A', N'EX26-B')
> ORDER BY Code;
> ```
>
> **Pourquoi :** Cette lecture fournit le point de référence ; tout test de transfert doit revenir aux mêmes valeurs après ROLLBACK.

### Atelier 5 — Simuler un transfert puis annuler

> [!question]- Atelier 5 — Simuler un transfert puis annuler
> Dans une transaction, diminue A de 20, augmente B de 20, consulte, puis annule volontairement toutes les écritures.

**Résultat attendu :** Pendant : 80,00 et 70,00 ; après l’essai : valeurs initiales inchangées.

> [!tip]- Indice pour l'atelier 5
> Le ROLLBACK de réussite est volontaire : c’est un essai.

> [!success]- Corrigé expliqué — Atelier 5
> ```sql
> SET XACT_ABORT ON;
> BEGIN TRY
>     BEGIN TRANSACTION;
>     UPDATE dbo.Ex26_Solde SET Solde = Solde - 20 WHERE Code = N'EX26-A';
>     UPDATE dbo.Ex26_Solde SET Solde = Solde + 20 WHERE Code = N'EX26-B';
>     SELECT Code, Solde FROM dbo.Ex26_Solde ORDER BY Code;
>     ROLLBACK TRANSACTION;
> END TRY
> BEGIN CATCH
>     IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
>     THROW;
> END CATCH;
> ```
>
> **Pourquoi :** Deux écritures appartiennent à la même transaction ; aucune ne doit survivre à l’annulation.

### Atelier 6 — Vérifier l’annulation

> [!question]- Atelier 6 — Vérifier l’annulation
> Après l’exercice 5, lis les mêmes comptes et compare avec le relevé pris avant.

**Résultat attendu :** Les soldes correspondent exactement à ceux de l’atelier 4.

> [!tip]- Indice pour l'atelier 6
> Ne réexécute pas le script d’initialisation entre ces deux relevés.

> [!success]- Corrigé expliqué — Atelier 6
> ```sql
> SELECT Code, Solde FROM dbo.Ex26_Solde
> WHERE Code IN (N'EX26-A', N'EX26-B')
> ORDER BY Code;
> ```
>
> **Pourquoi :** L’observation de l’état persistant est le test réel d’un ROLLBACK, contrairement à un simple message PRINT.

### Atelier 7 — Provoquer un CHECK et gérer l’échec

> [!question]- Atelier 7 — Provoquer un CHECK et gérer l’échec
> Essaie d’écrire un solde négatif dans la table Ex26, capture l’erreur, puis annule si une transaction existe.

**Résultat attendu :** Une erreur CHECK capturée ; aucun solde négatif persistant.

> [!tip]- Indice pour l'atelier 7
> La table possède une contrainte `CHECK (Solde >= 0)`.

> [!success]- Corrigé expliqué — Atelier 7
> ```sql
> SET XACT_ABORT ON;
> BEGIN TRY
>     BEGIN TRANSACTION;
>     UPDATE dbo.Ex26_Solde SET Solde = -1 WHERE Code = N'EX26-A';
>     COMMIT TRANSACTION;
> END TRY
> BEGIN CATCH
>     SELECT ERROR_NUMBER() AS Code, XACT_STATE() AS Etat;
>     IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
> END CATCH;
> ```
>
> **Pourquoi :** La contrainte rejette l’écriture ; vérifier XACT_STATE évite un ROLLBACK aveugle.

### Atelier 8 — Ne pas masquer l’erreur

> [!question]- Atelier 8 — Ne pas masquer l’erreur
> Écris un modèle réutilisable qui relance une erreur dans le CATCH après avoir fermé la transaction. Ne lance aucune modification de données.

**Résultat attendu :** Un message de simulation, aucune transaction active après exécution.

> [!tip]- Indice pour l'atelier 8
> `THROW;` sans argument est réservé à un CATCH.

> [!success]- Corrigé expliqué — Atelier 8
> ```sql
> BEGIN TRY
>     BEGIN TRANSACTION;
>     SELECT N'Simulation sans écriture' AS Observation;
>     ROLLBACK TRANSACTION;
> END TRY
> BEGIN CATCH
>     IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
>     THROW;
> END CATCH;
> ```
>
> **Pourquoi :** Ce squelette respecte l’idée centrale : aucune transaction ouverte en sortie et propagation de la cause si une erreur se produit.

## Fil rouge et synthèse

Poursuis avec [[Étape 18 - Fiabiliser une création de commande|le jalon 18]], qui transforme l'enregistrement d'une commande de test en procédure transactionnelle sûre. Le script **60** crée la procédure sur le laboratoire, mais ne l'appelle automatiquement qu'en situation **d'échec attendu**.

**Avant le chapitre 27**, vérifie que tu sais distinguer la **réparation locale d'un test**, la **propagation d'une erreur au client**, et une transaction restée ouverte. Une erreur SQL n'est pas un simple message à afficher.

- [ ] **Chapitre 26 validé** : leçons comprises, ateliers exécutés dans le laboratoire et cas limites vérifiés. #suivi-sql-server-lbd

[[00 - Sommaire de la programmation T-SQL|Sommaire de partie]] · [[01 - Tableau de bord|Progression]]
