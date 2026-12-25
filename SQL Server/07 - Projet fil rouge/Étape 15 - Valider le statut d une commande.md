---
title: "Étape 15 — Valider le statut d'une commande"
type: jalon
parcours: sql-server-lbd
partie: 4
ordre: 15
prerequis: 23
obligatoire: true
tags: [sql-server, fil-rouge, if, validation]
---

# Étape 15 — Valider le statut d'une commande

> [!info] Navigation
> [[Chapitre 23 - Contrôler les traitements avec IF et WHILE|Prérequis 23]] · [[Étape 14 - Parametrer les rapports commerciaux|Jalon précédent]] · [[01 - Tableau de bord|Progression]]

**Besoin métier :** avant de présenter le total d'une commande, ton traitement doit savoir si le numéro existe et si la commande est confirmée. Une commande inconnue, annulée ou confirmée ne doit pas recevoir le même diagnostic.

Tu utiliseras ici **`DECLARE`, `IF`, `ELSE IF`, `EXISTS` et un `SELECT` scalaire** déjà enseignés. **Aucune écriture en base** ni procédure stockée n'est nécessaire. La gestion avancée des erreurs (`THROW`, `TRY...CATCH`) sera reprise au chapitre 26.

## Missions

1. Déclarer `@Numero nvarchar(30)`, initialisé à `COM-001`.
2. Tester si ce numéro existe. Si non, retourner le texte `Commande inconnue`.
3. S'il existe, récupérer son statut dans une variable.
4. Si le statut est différent de `Confirmee`, renvoyer `Commande non confirmée`.
5. Dans le cas confirmé, calculer et afficher son total historique.
6. Tester obligatoirement `COM-001` et `COM-INCONNUE-15`. Pour un cas non confirmé, si tu as exécuté le **jalon 11** et que `COM-FR11-001` est bien annulée, utilise ce numéro. Sinon, explique comment tu préparerais une commande dédiée sans modifier les deux commandes historiques.

## Contrats de sortie

| Test | Comportement attendu |
|---|---|
| `COM-001` | Une ligne `Commande confirmée`, total 99,30 sur jeu de référence |
| `COM-INCONNUE-15` | Une ligne `Commande inconnue`, sans faux total de zéro |
| `COM-FR11-001` | `Commande non confirmée` **si** le jalon 11 a créé et annulé cette commande |

> [!tip]- Indices
> **1.** Une branche `IF NOT EXISTS (...)` peut gérer l'absence avant tout calcul.
>
> **2.** Déclare `@Statut` avant la condition et affecte-le par un `SET` contenant un `SELECT` scalaire.
>
> **3.** Le statut `Annulee` est une valeur métier du laboratoire, sans accent dans le script SQL.

> [!success]- Corrigé expliqué
> ```sql
> USE [LBD_GestionCommerciale];
> GO
> DECLARE @Numero nvarchar(30) = N'COM-001';
> DECLARE @Statut nvarchar(20);
> IF NOT EXISTS (
>     SELECT 1 FROM dbo.Commande WHERE NumeroCommande = @Numero
> )
> BEGIN
>     SELECT N'Commande inconnue' AS Diagnostic;
> END
> ELSE
> BEGIN
>     SET @Statut = (
>         SELECT Statut FROM dbo.Commande
>         WHERE NumeroCommande = @Numero
>     );
>     IF @Statut <> N'Confirmee'
>         SELECT N'Commande non confirmée' AS Diagnostic;
>     ELSE
>     BEGIN
>         SELECT N'Commande confirmée' AS Diagnostic,
>                COALESCE(SUM(l.Quantite * l.PrixUnitaire), 0) AS Total
>         FROM dbo.Commande AS co
>         LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
>         WHERE co.NumeroCommande = @Numero;
>     END;
> END;
> ```
>
> Le test d'existence est exécuté **avant** le contrôle du statut. La contrainte d'unicité garantit que le `SET` récupère au plus un statut. `LEFT JOIN` conserve une commande existante sans lignes, qui donnerait zéro ; une commande inconnue suit la première branche et n'est jamais assimilée à zéro. Le script `51 - Fil rouge validation commande.sql` exécute les trois cas en lecture seule.

**Livrables :** le code, la trace de trois cas lorsque disponibles, et une justification de l'ordre des tests. Si `COM-FR11-001` est absent, ne crée pas une fausse donnée « annulée » dans les tables historiques uniquement pour la recette : mentionne ce cas comme non applicable.

- [ ] **Jalon 15 validé** : branche absence, branche non-confirmation (si donnée disponible) et total confirmé maîtrisés. #suivi-sql-server-lbd

[[Étape 16 - Exposer un rapport de commande reutilisable|Jalon suivant après le chapitre 24]] · [[01 - Tableau de bord|Progression]]
