---
title: "Étape 10 — Charger un jeu de commandes contrôlé"
type: jalon
parcours: sql-server-lbd
partie: 3
ordre: 10
prerequis: 18
obligatoire: true
tags: [sql-server, fil-rouge, insertion, controle]
---

# Étape 10 — Charger un jeu de commandes contrôlé

> [!info] Navigation
> [[Chapitre 18 - Insérer des données de manière fiable|Prérequis : chapitre 18]] · [[Étape 09 - Construire le schema de gestion commerciale|Jalon précédent]] · [[01 - Tableau de bord|Progression]]

**Contexte :** le schéma du jalon 09 est prêt. La boutique a besoin d'un jeu de données reproductible pour tester ensuite ses futures opérations CRUD et ses procédures stockées. **Les identifiants techniques doivent être récupérés réellement, jamais inventés.**

**Livrables :** `Jalon10_Chargement.sql` (ta version commentée du script `33`) et `Jalon10_Controle.md` (résultats vérifiés et anomalies potentielles). Le script `35 - Fil rouge chargement commandes.sql` contient une proposition de recette reproductible.

## Missions

1. **Charger les trois clients et les trois produits.** Utilise e-mail et référence pour empêcher les doublons de chargement. Ne fournis aucune valeur aux colonnes `IDENTITY`.
2. **Charger les deux commandes.** `COM-001` appartient à Ada et `COM-002` à Mehdi. Écris les commandes avec leurs dates du 10 et 11 janvier 2026 et le statut `Confirmee`. Le lien avec le client doit être issu d'une recherche sur l'e-mail.
3. **Charger les trois lignes.** Deux claviers à 39,90 et une souris à 19,50 dans `COM-001`, un écran à 149,00 dans `COM-002`. Retrouve `CommandeID` par numéro et `ProduitID` par référence.
4. **Contrôler puis rejouer.** Affiche chaque ligne et les montants ; relance le script `33` **une seconde fois** et vérifie qu'il ne crée ni client ni commande en double et qu'il conserve les deux totaux calculés.

## Résultats attendus, sur le jeu de référence intact

| Numéro | Nombre de références | Unités | Montant historique |
|---|---:|---:|---:|
| `COM-001` | 2 | 3 | 99,30 |
| `COM-002` | 1 | 1 | 149,00 |

Ces chiffres **proviennent des données fictives du laboratoire**, pas de la sauvegarde AdventureWorks2025. Ils resteront exacts lors d'une relance **si les commandes et les lignes n'ont pas été modifiées**. L'ensemble de la base peut contenir d'autres clients, produits et commandes issus de tes ateliers ; c'est pourquoi les vérifications sont filtrées sur des clés métier précises.

## Tests de réception

- Il existe exactement un client par e-mail de référence et un produit par référence de catalogue.
- `COM-001` est bien reliée à Ada, et `COM-002` à Mehdi, indépendamment des numéros `ClientID` générés.
- Il existe trois couples commande-produit pour ces commandes ; la quantité totale est quatre unités.
- Le montant 99,30 est obtenu avec les **prix stockés dans les lignes**, pas avec les tarifs catalogue recalculés a posteriori.
- Une seconde exécution du script de chargement ne crée pas de nouvelles lignes métier. Sur la base non modifiée, les deux agrégats restent identiques.

> [!tip]- Indices progressifs
> **1.** Pour les parents, `INSERT ... SELECT ... WHERE NOT EXISTS` teste les clés `UNIQUE` déjà enseignées.
>
> **2.** Pour une commande, fais une jointure entre tes valeurs à importer et `dbo.Client` via `Email`.
>
> **3.** Pour une ligne, retrouve simultanément les deux identifiants via `NumeroCommande` et `Reference`.
>
> **4.** Le calcul d'un total historique est `SUM(Quantite * PrixUnitaire)` après regroupement par numéro de commande.

> [!success]- Corrigé du contrôle et explications
> ```sql
> USE [LBD_GestionCommerciale];
>
> SELECT co.NumeroCommande, cl.Nom AS Client,
>        COUNT(*) AS ReferencesDifferentes,
>        SUM(l.Quantite) AS Unites,
>        SUM(l.Quantite * l.PrixUnitaire) AS TotalHistorique
> FROM dbo.Commande AS co
> INNER JOIN dbo.Client AS cl ON cl.ClientID = co.ClientID
> INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
> WHERE co.NumeroCommande IN (N'COM-001', N'COM-002')
> GROUP BY co.NumeroCommande, cl.Nom
> ORDER BY co.NumeroCommande;
> ```
>
> `COUNT(*)` compte les références **distinctes dans notre modèle** parce que la PK de `LigneCommande` interdit deux lignes du même produit dans une commande. `SUM(Quantite)` compte les unités. Le total ne prend pas le prix catalogue actuel : `PrixUnitaire` garde le prix réellement inscrit à la commande. Le script `33` contient le chargement complet, dont les associations par clés métier et les tests `NOT EXISTS`.

## Compte rendu attendu

Documente les quatre vérifications faites dans SSMS : présence des parents, associations correctes, montants, et absence de nouveaux doublons après second passage. Termine par deux phrases distinguant **ce que garantit une contrainte SQL** et **ce que contrôle ton script de chargement**.

- [ ] **Étape 10 validée** : deux commandes et trois lignes vérifiées, rejouabilité démontrée, compte rendu rempli. #suivi-sql-server-lbd

[[Étape 09 - Construire le schema de gestion commerciale|← Jalon 09]] · [[Chapitre 19 - Modifier et supprimer des données sans accident|Chapitre 19 →]] · [[01 - Tableau de bord|Progression]]
