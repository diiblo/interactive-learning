---
title: "Étape 23 — Publier un accès de lecture minimale"
type: jalon
parcours: sql-server-lbd
partie: 5
ordre: 23
prerequis: 31
obligatoire: true
tags: [sql-server, fil-rouge, pratiques-professionnelles]
---

# Étape 23 — Publier un accès de lecture minimale

> [!info] Fil rouge — obligatoire
> [[Chapitre 31 - Protéger les données par les rôles et permissions|Chapitre 31]] · [[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Mission :** Une équipe de consultation doit voir les produits actifs sans recevoir des permissions générales sur les tables commerciales.

**Environnement :** `LBD_GestionCommerciale`. La base `AdventureWorks2025` n'est jamais modifiée. Ce jalon se réalise après le chapitre **31**.

## Cahier des charges

1. Définir la vue `dbo.vw_LBD_FR23_CatalogueActif` : référence, libellé, prix et produits actifs uniquement.
2. Créer le rôle `LBD_FR23_Consultation` et un utilisateur **sans login** `LBD_FR23_Lecteur`.
3. Ajouter l'utilisateur au rôle et accorder `SELECT` uniquement sur la vue.
4. Confirmer l'appartenance et la permission explicite dans les métadonnées.
5. Expliquer pourquoi le test final devrait se faire avec une identité réellement limitée avant la mise en production.

## Recette obligatoire

| Test | Résultat attendu |
|---|---|
| Vue | Seuls les produits `Actif = 1` ; colonnes de reporting limitées |
| Rôle | Appartenance unique, même après relance |
| Permissions | `GRANT SELECT` sur la vue ; aucun `GRANT` global du script |
| Identité | Utilisateur `WITHOUT LOGIN`, aucun mot de passe |
| Données | Aucune commande ni produit modifié |

> [!question]- Travail autonome — Jalon 23
> Construis la solution dans `Jalon23.sql`, prépare les relevés de test et explique les décisions techniques. Consulte le corrigé seulement après une première tentative.

> [!tip]- Indice
> Décompose les responsabilités et vérifie le résultat intermédiaire avant l'étape suivante. Ne modifie aucune commande historique pour satisfaire le test.

> [!success]- Corrigé expliqué — Jalon 23
> ```sql
> CREATE OR ALTER VIEW dbo.vw_LBD_FR23_CatalogueActif
> AS SELECT Reference,Libelle,PrixCatalogue
> FROM dbo.Produit WHERE Actif=1;
> -- Exécuter le script 78 pour le découpage GO,
> -- CREATE ROLE, CREATE USER WITHOUT LOGIN et les GRANT.
> SELECT * FROM dbo.vw_LBD_FR23_CatalogueActif;
> ```
>
> **Pourquoi :** La vue constitue une surface de lecture limitée ; les droits doivent viser l’objet exposé. Le script 78 fournit les différents lots SQL nécessaires pour créer la vue puis attribuer le rôle.
>
> **Script de référence :** `78 - Fil rouge vue commerciale et role lecture.sql`. Les extraits sont destinés à SSMS, mais cette livraison n'a pas été exécutée sur un serveur SQL Server 2025.

**Livrables :** Vue et script de droits, contrôle des métadonnées, tableau des permissions attendues, limites des utilisateurs sans login.

- [ ] **Jalon 23 validé** : fonctionnalité, tests et limites documentés. #suivi-sql-server-lbd

[[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]
