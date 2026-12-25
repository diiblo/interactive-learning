---
title: "Étape 17 — Réutiliser les calculs de commandes"
type: jalon
parcours: sql-server-lbd
partie: 4
ordre: 17
prerequis: 25
obligatoire: true
tags: [sql-server, fil-rouge, t-sql]
---

# Étape 17 — Réutiliser les calculs de commandes

> [!info] Fil rouge, obligatoire
> [[Chapitre 25 - Écrire des fonctions scalaires et tabulaires|Chapitre 25]] · [[00 - Sommaire de la programmation T-SQL|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Mission :** les rapports doivent présenter le détail historique d’une commande, réutilisable comme une table sans recopier les jointures.

**Environnement :** `LBD_GestionCommerciale`, préparé par les scripts `31` à `33`. `AdventureWorks2025` reste une base de consultation **en lecture seule**. Ce jalon utilise uniquement les notions déjà introduites jusqu'au chapitre 25.

## Contrat à respecter

1. Définir une fonction table inline `dbo.ufn_LBD_FR17_DetailCommande` prenant un numéro métier `nvarchar(30)`.
2. Retourner numéro, date, nom du client, référence, libellé, quantité, prix **historique** et montant de chaque ligne.
3. Joindre `Commande`, `Client`, `LigneCommande`, `Produit` sans présumer les `IDENTITY`.
4. Garantir une lecture seule. Un numéro absent doit fournir **zéro ligne**, pas une fausse commande de montant nul.
5. L'ordre de présentation sera fixé lors du `SELECT` appelant.

## Vérifications obligatoires

| Test | Critère |
|---|---|
| `COM-001` | Deux références et total cumulé 99,30 sur le jeu initial |
| `COM-002` | Une référence ECR-003 à 149,00 |
| `COM-INCONNUE-FR17` | Zéro ligne |
| Relecture des commandes | Aucune donnée écrite |

> [!question]- Travail autonome — Jalon 17
> Écris la solution dans un fichier `Jalon17.sql`. Exécute chaque test, conserve les résultats et justifie les cas limites. Ne lis le corrigé qu'après avoir essayé.

> [!tip]- Indice
> Relis la section centrale du chapitre 25, puis vérifie d'abord le contrat des paramètres et les effets sur les données avant de programmer.

> [!success]- Corrigé expliqué — Jalon 17
> ```sql
> USE [LBD_GestionCommerciale];
> GO
> CREATE OR ALTER FUNCTION dbo.ufn_LBD_FR17_DetailCommande (@Numero nvarchar(30))
> RETURNS TABLE
> AS RETURN (
>     SELECT co.NumeroCommande, co.DateCommande, c.Nom AS NomClient,
>            p.Reference, p.Libelle, l.Quantite, l.PrixUnitaire,
>            l.Quantite * l.PrixUnitaire AS TotalHistoriqueLigne
>     FROM dbo.Commande AS co
>     JOIN dbo.Client AS c ON c.ClientID=co.ClientID
>     JOIN dbo.LigneCommande AS l ON l.CommandeID=co.CommandeID
>     JOIN dbo.Produit AS p ON p.ProduitID=l.ProduitID
>     WHERE co.NumeroCommande=@Numero
> );
> GO
> SELECT Reference, TotalHistoriqueLigne
> FROM dbo.ufn_LBD_FR17_DetailCommande(N'COM-001') ORDER BY Reference;
> ```
>
> **Explication :** La fonction inline réunit les jointures et le calcul historique ; la requête appelante choisit le tri. Les montants viennent de `LigneCommande`, pas du prix catalogue courant. Elle n’écrit aucun enregistrement.
>
> **Fichier exécutable :** `56 - Fil rouge fonctions detail commercial.sql` contient la solution complète, les délimitations `GO` nécessaires et les tests. La démonstration a été conçue pour la base de laboratoire, mais n'a pas été exécutée ici sur SQL Server 2025.

**Livrables :** script SQL, captures ou relevés de résultats des tests et une courte note expliquant ce qui échouerait si le traitement était mal paramétré.

- [ ] **Jalon 17 validé** : contrat, cas limites, tests et absence d'effet non souhaité vérifiés. #suivi-sql-server-lbd

[[00 - Sommaire de la programmation T-SQL|Sommaire]] · [[01 - Tableau de bord|Progression]]
