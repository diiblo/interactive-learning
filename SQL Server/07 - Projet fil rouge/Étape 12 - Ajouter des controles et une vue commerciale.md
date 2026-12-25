---
title: "Étape 12 — Ajouter des contrôles et une vue commerciale"
type: jalon
parcours: sql-server-lbd
partie: 3
ordre: 12
prerequis: 20
obligatoire: true
tags: [sql-server, fil-rouge, alter, vue, contraintes]
---

# Étape 12 — Ajouter des contrôles et une vue commerciale

> [!info] Navigation
> [[Chapitre 20 - Faire évoluer le schéma et créer des vues|Prérequis 20]] · [[Étape 11 - Corriger et annuler une commande de test|Jalon précédent]] · [[01 - Tableau de bord|Progression]] · [[Étape 13 - Enregistrer une commande atomiquement|Jalon suivant →]]

**Contexte :** le catalogue a grandi. La boutique souhaite mémoriser un **seuil d'alerte** par produit et donner au responsable commercial une **vue synthétique des commandes**, incluant celles qui n'ont pas de lignes.

**Livrables :** `Jalon12_Migration.sql`, `Jalon12_Vue.sql` et `Jalon12_Recette.md`. Le fichier `42 - Fil rouge seuil et vue commerciale.sql` est le modèle complet ; consulte-le après avoir construit ta propre solution.

## Prérequis et sécurité

Cette fois, la migration touche réellement `dbo.Produit` de la base **`LBD_GestionCommerciale`**. Il ne s'agit plus seulement des tables `Ex19_*`. Vérifie la base active et réserve l'exécution à une instance de laboratoire autorisée. **Ne lance jamais cette migration dans AdventureWorks2025.** La colonne ajoutée restera dans ton laboratoire après le jalon.

## Missions

1. **Faire l'inventaire.** Liste les colonnes de `dbo.Produit` et vérifie si `StockAlerte` existe déjà.
2. **Ajouter le seuil.** Sur une base initiale, ajoute `StockAlerte int NOT NULL` avec valeur par défaut 5 pour les nouvelles lignes et les lignes existantes. Le script fourni utilise une garde pour une deuxième exécution séquentielle.
3. **Contrôler la validité.** Installe `CK_Produit_StockAlerte` afin de refuser les valeurs négatives ; vérifie que la contrainte est active et fiable.
4. **Créer une vue commerciale.** `dbo.v_CommandesSynthese` doit afficher numéro, client, statut, nombre de références et total historique. Une commande sans ligne doit rester visible et présenter zéro référence, zéro montant.
5. **Faire la recette.** La vue doit retourner une ligne par numéro de commande. Vérifie les montants de référence `COM-001` et `COM-002` ainsi que l'absence de lignes du test annulé `COM-FR11-001` si le jalon 11 a été réalisé.
6. **Tester la rejouabilité.** Relance le script fourni : il ne doit ni ajouter une deuxième colonne ni une deuxième contrainte du même nom.

## Critères de réception

- Chaque produit présent au moment de la première migration reçoit un seuil initial de 5 ; les seuils explicitement modifiés ensuite sont conservés lors d'une seconde exécution.
- `CK_Produit_StockAlerte` existe, est activée et vérifiée.
- Les commandes initiales affichent 99,30 et 149,00 avec respectivement deux et une références (si leur historique de démonstration est intact).
- Une commande de test annulée sans ligne renvoie zéro référence et un montant zéro.
- Le script ne modifie aucun produit ni commande d'AdventureWorks2025.

> [!tip]- Indices progressifs
> **1.** `COL_LENGTH(N'dbo.Produit', N'StockAlerte')` indique si la colonne existe ; le cours a expliqué le principe du contrôle avant migration.
>
> **2.** `ALTER TABLE ... ADD ... NOT NULL ... DEFAULT (5) WITH VALUES` renseigne aussi les lignes déjà présentes.
>
> **3.** Après un `GO`, commence `CREATE OR ALTER VIEW` ; termine le lot par `GO` avant d'interroger la vue.
>
> **4.** `LEFT JOIN` et `COUNT(l.ProduitID)` sont indispensables pour afficher correctement les commandes sans lignes.

> [!success]- Corrigé : la logique de la vue
> ```sql
> USE [LBD_GestionCommerciale];
> GO
> CREATE OR ALTER VIEW dbo.v_CommandesSynthese
> AS
> SELECT co.NumeroCommande, cl.Nom AS NomClient, co.Statut,
>        COUNT(l.ProduitID) AS ReferencesDifferentes,
>        COALESCE(SUM(l.Quantite * l.PrixUnitaire), 0) AS TotalHistorique
> FROM dbo.Commande AS co
> INNER JOIN dbo.Client AS cl ON cl.ClientID = co.ClientID
> LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
> GROUP BY co.NumeroCommande, cl.Nom, co.Statut;
> GO
> SELECT NumeroCommande, Statut, ReferencesDifferentes, TotalHistorique
> FROM dbo.v_CommandesSynthese
> WHERE NumeroCommande IN (N'COM-001', N'COM-002', N'COM-FR11-001')
> ORDER BY NumeroCommande;
> ```
>
> `COUNT(l.ProduitID)` ignore les colonnes enfants nulles, contrairement à `COUNT(*)`. `COALESCE` traduit l'absence de lignes en zéro pour le rapport. Le script `42` contient également l'ajout conditionnel de colonne et de contrainte, ainsi que le contrôle du catalogue.

## Compte rendu attendu

Explique pourquoi la vue **ne remplace pas** la table de commandes, pourquoi un `DEFAULT` n'interdit pas une valeur négative explicite, et comment tu as validé la migration sur des données déjà présentes.

- [ ] **Jalon 12 validé** : nouvelle colonne et contrainte vérifiées, vue installée, montants historiques contrôlés. #suivi-sql-server-lbd

[[Chapitre 20 - Faire évoluer le schéma et créer des vues|← Chapitre 20]] · [[Étape 13 - Enregistrer une commande atomiquement|Jalon 13 après le chapitre 21]] · [[01 - Tableau de bord|Progression]]
