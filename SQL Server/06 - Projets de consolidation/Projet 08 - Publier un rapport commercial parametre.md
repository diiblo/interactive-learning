---
title: "Projet 08 — Publier un rapport commercial paramétré"
type: projet
parcours: sql-server-lbd
partie: 4
ordre: 8
prerequis: 24
obligatoire: false
tags: [sql-server, projet, optionnel, procedure, reporting]
---

# Projet 08 — Publier un rapport commercial paramétré

> [!info] Projet de consolidation facultatif
> [[Chapitre 24 - Créer et exécuter des procédures stockées|Prérequis 24]] · [[Étape 16 - Exposer un rapport de commande reutilisable|Jalon 16]] · [[01 - Tableau de bord|Progression]]

**Mission :** l'équipe commerciale veut obtenir en une seule commande le chiffre d'affaires **historique confirmé** sur un intervalle de dates. Elle ne doit pas avoir à modifier une requête longue à chaque changement de période.

Construis `dbo.usp_LBD_P08_RapportPeriode`, procédure en lecture seule, qui reçoit `@Debut date` et `@Fin date`. Son contrat : si une des deux dates est absente ou si la fin précède le début, **retourner le code 2** sans afficher un faux chiffre d'affaires. Sinon, produire la liste des commandes confirmées de la période, avec les totaux historiques, puis **retourner le code 0**.

## Règles fonctionnelles

- **Source :** base `LBD_GestionCommerciale` ; tables `Commande`, `Client` et `LigneCommande`. Ne jamais modifier AdventureWorks2025.
- **Filtre :** dates inclusives, comparaison sur `DateCommande` (type `date`), statut `Confirmee` uniquement.
- **Montants :** somme de `Quantite * PrixUnitaire`, pas de produit « prix catalogue courant ».
- **Tri :** date puis numéro métier afin d'obtenir une sortie déterministe.
- **Architecture :** une procédure nommée préfixée `usp_LBD_P08`, une validation `IF`, `SET NOCOUNT ON` et des paramètres nommés.
- **Sortie :** lignes avec numéro, date, nom client et total historique ; le code `RETURN` documente la validité des paramètres.

## Plan de réalisation

1. Définis les paramètres et le code de retour avant de chercher à joindre les tables.
2. Écris et valide la requête de rapport **en lecture seule**, pour les dates du 10 au 11 janvier 2026.
3. Encapsule la requête dans `CREATE OR ALTER PROCEDURE` avec des bornes contrôlées.
4. Teste trois situations : deux dates valides, dates inversées, et période future sans commandes.
5. Fais une relance de `CREATE OR ALTER` et vérifie que l'appel conserve le même contrat.
6. Explique pourquoi une commande annulée ou sans ligne ne doit pas être intégrée silencieusement au même total qu'une commande confirmée. En cas de commande confirmée sans ligne, le contrat retourne zéro via `COALESCE`.

## Tests attendus

| Appel | Résultat attendu |
|---|---|
| `2026-01-10` → `2026-01-11` | `COM-001` : 99,30 et `COM-002` : 149,00 (total des deux : **248,30** sur le jeu initial) ; code 0 |
| `2026-01-11` → `2026-01-10` | Code 2, aucun rapport valide |
| `2027-01-01` → `2027-01-31` | Code 0, aucune commande (sauf données de test ajoutées volontairement) |

> [!tip]- Indices
> **1.** Utilise `IF @Debut IS NULL OR @Fin IS NULL OR @Debut > @Fin` pour les bornes.
>
> **2.** L'agrégat de chaque commande nécessite `GROUP BY` avec le numéro, la date et le client.
>
> **3.** `LEFT JOIN` conserve une commande confirmée même si aucune ligne n'est trouvée, et `COALESCE(SUM(...),0)` traduit le total en zéro.

> [!success]- Corrigé expliqué et script modèle
> Le fichier `54 - Projet facultatif rapport par periode.sql` contient la procédure **complète et exécutable**, ainsi que ses trois appels de contrôle. Le principe métier est le suivant :
>
> ```sql
> SELECT co.NumeroCommande, co.DateCommande, c.Nom,
>        COALESCE(SUM(l.Quantite * l.PrixUnitaire), 0) AS TotalHistorique
> FROM dbo.Commande AS co
> INNER JOIN dbo.Client AS c ON c.ClientID = co.ClientID
> LEFT JOIN dbo.LigneCommande AS l ON l.CommandeID = co.CommandeID
> WHERE co.Statut = N'Confirmee'
>   AND co.DateCommande >= @Debut AND co.DateCommande <= @Fin
> GROUP BY co.NumeroCommande, co.DateCommande, c.Nom
> ORDER BY co.DateCommande, co.NumeroCommande;
> ```
>
> Ce fragment est **le corps du rapport**, pas un script autonome : les variables `@Debut` et `@Fin` viennent des paramètres de la procédure complète. `GROUP BY` garantit un total par commande ; les dates déterminent la population ; la colonne de montant garde le prix historique même si le catalogue évolue.

**Livrables :** fichier de procédure, jeu de tests et note justifiant les cas invalides et vides. Ce projet est facultatif et ne compte pas dans le pourcentage obligatoire.

- [ ] **Projet 08 terminé** : procédure paramétrée, recette des trois cas et justification métier des totaux. #suivi-sql-server-lbd

[[00 - Sommaire de la programmation T-SQL|Sommaire]] · [[01 - Tableau de bord|Progression]]
