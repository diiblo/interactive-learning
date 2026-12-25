---
title: "Étape 13 — Enregistrer une commande atomiquement"
type: jalon
parcours: sql-server-lbd
partie: 3
ordre: 13
prerequis: 21
obligatoire: true
tags: [sql-server, fil-rouge, transaction, commit, rollback]
---

# Étape 13 — Enregistrer une commande atomiquement

> [!info] Navigation
> [[Chapitre 21 - Sécuriser les opérations avec les transactions|Prérequis 21]] · [[Étape 12 - Ajouter des controles et une vue commerciale|Jalon précédent]] · [[01 - Tableau de bord|Progression]]

**Besoin métier :** Lina passe une commande comprenant un clavier et deux souris. La boutique refuse qu'une commande soit enregistrée sans ses lignes ou avec un montant incorrect. Toutes les écritures doivent donc former **une seule transaction**.

**Livrables :** `Jalon13_Commande.sql`, `Jalon13_Recette.md`, un schéma de la séquence des opérations (texte ou dessin) et une explication de ce qui se passe en cas d'échec. Le script de référence est `44 - Fil rouge commande transactionnelle.sql`.

## Données connues

| Champ | Valeur |
|---|---|
| Numéro métier | `COM-FR13-001` |
| Cliente | `lina.chen@example.test` |
| Date | 15 février 2026 |
| Statut final | `Confirmee` |
| Ligne 1 | `CLAV-001`, quantité 1, prix historique 39,90 |
| Ligne 2 | `SOUR-002`, quantité 2, prix historique 19,50 |
| **Total de référence** | **78,90** pour trois unités et deux références |

Le montant est calculé sur les données du laboratoire, pas sur la base AdventureWorks. Utilise les références métier pour retrouver les `ClientID`, `ProduitID` et `CommandeID` ; **n'invente pas les identifiants générés**.

## Missions

1. **Contrôler les parents.** Lina, le clavier et la souris doivent exister. Commence par des `SELECT` sur les trois clés métier.
2. **Délimiter l'unité.** Démarre `BEGIN TRANSACTION` avant l'insertion de la commande et de ses lignes. Explique pourquoi deux `INSERT` séparés en autocommit ne seraient pas équivalents.
3. **Insérer l'en-tête une seule fois.** Le numéro `COM-FR13-001` est unique dans notre modèle. La version modèle utilise `NOT EXISTS` pour permettre un second passage séquentiel.
4. **Insérer les deux lignes.** Retrouve les identifiants par les jointures déjà étudiées, et sauvegarde les **prix historiques fournis** au lieu de recopier silencieusement un prix catalogue actuel.
5. **Contrôler avant validation.** Il doit y avoir deux références, trois unités et 78,90. Si les conditions ne sont pas satisfaites, la transaction ne doit pas être validée.
6. **Tester la robustesse.** Étudie le patron `TRY...CATCH` fourni. Le chapitre 21 a montré son comportement ; les chapitres 23 et 26 t'apprendront à le concevoir seul. Vérifie que l'erreur bloque le `COMMIT`.
7. **Tester une relance.** Sur un jeu initial conforme, une seconde exécution du script `44` n'ajoute aucune nouvelle commande et aucune ligne supplémentaire.

## Recette à rendre

```sql
USE [LBD_GestionCommerciale];
SELECT co.NumeroCommande, c.Email,
       COUNT(l.ProduitID) AS ReferencesDifferentes,
       SUM(l.Quantite) AS Unites,
       SUM(l.Quantite * l.PrixUnitaire) AS TotalHistorique
FROM dbo.Commande AS co
INNER JOIN dbo.Client AS c ON c.ClientID = co.ClientID
INNER JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
WHERE co.NumeroCommande = N'COM-FR13-001'
GROUP BY co.NumeroCommande, c.Email;
```

Le résultat attendu est une seule ligne au nom de `COM-FR13-001` avec Lina, deux références, trois unités et 78,90. Après une deuxième exécution, ces valeurs sont inchangées. `COM-001` et `COM-002` doivent garder leurs montants historiques initiaux, sauf modification volontaire extérieure au jalon.

> [!tip]- Indices progressifs
> **1.** Fais d'abord le `SELECT` de contrôle, puis traite le numéro métier comme une clé unique.
>
> **2.** `INSERT ... SELECT` permet de rejoindre chaque référence produit à son vrai identifiant.
>
> **3.** La frontière transactionnelle entoure la création de l'en-tête **et** celle des lignes.
>
> **4.** `HAVING` sur la commande permet de vérifier l'agrégat avant `COMMIT` ; l'enveloppe d'erreur complète est fournie dans le script `44`.

> [!success]- Corrigé expliqué et script réellement exécutable
> Le traitement complet et protégé se trouve dans le **fichier `44 - Fil rouge commande transactionnelle.sql`** (à ouvrir puis exécuter dans SSMS). Les étapes qui en déterminent la correction sont :
>
> 1. `SET XACT_ABORT ON` et le bloc `TRY...CATCH` fourni sécurisent les erreurs d'exécution attendues.
> 2. `BEGIN TRANSACTION` entoure à la fois l'en-tête et les deux lignes de commande.
> 3. Les trois identifiants sont retrouvés par les clés métier uniques, jamais inventés.
> 4. `HAVING COUNT(*) = 2 AND SUM(Quantite) = 3 AND SUM(Quantite * PrixUnitaire) = 78.90` vérifie que la commande est complète.
> 5. Si la recette est satisfaite, `COMMIT` valide. Sinon, le modèle fourni déclenche une erreur, puis `ROLLBACK` et `THROW` la transmettent.
>
> **Pourquoi ne pas se contenter d'un `BEGIN TRANSACTION` isolé ?** Une transaction laissée ouverte ne protège pas correctement ton travail et peut garder des verrous. C'est pour cette raison que le cours renvoie au fichier **44, complet et autonome**, plutôt qu'à un fragment SQL trompeur. Lis-le, exécute-le et vérifie l'état final avec la requête de recette ci-dessus.

## À ne pas confondre

Le total de la commande correspond au **prix historique des lignes**. Modifier demain `dbo.Produit.PrixCatalogue` ne doit pas réécrire le montant déjà accepté. Le contrat d'atomicité concerne la **commande et ses détails**, pas l'ensemble du catalogue ou toutes les commandes de la base.

- [ ] **Jalon 13 validé** : commande complète, total 78,90, seconde exécution stable et limites de la transaction expliquées. #suivi-sql-server-lbd

[[Chapitre 21 - Sécuriser les opérations avec les transactions|← Chapitre 21]] · [[Projet 07 - Gerer un panier transactionnel|Projet facultatif]] · [[01 - Tableau de bord|Progression]]

[[Étape 14 - Parametrer les rapports commerciaux|Poursuivre au jalon 14 après le chapitre 22 →]]
