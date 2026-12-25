---
title: "Projet 06 — Concevoir un service d'abonnements"
type: projet
parcours: sql-server-lbd
partie: 3
ordre: 6
prerequis: 18
obligatoire: false
tags: [sql-server, projet-facultatif, modelisation, ddl, insertion]
---

# Projet de consolidation 06 — Concevoir un service d'abonnements

**Facultatif, après le chapitre 18.** Cette mission consolide les compétences acquises depuis le chapitre 16 : analyser une relation métier, créer un schéma minimal et charger des données reproductibles. Elle ne contribue pas au pourcentage obligatoire.

## Besoin métier

Une boutique souhaite proposer des offres d'abonnement. Elle connaît déjà ses clients dans `dbo.Client`, mais doit définir des **offres** et enregistrer des **abonnements**. Un client peut souscrire plusieurs offres, et une offre peut être souscrite par plusieurs clients. Une même souscription ne doit pas se répéter avec la même date de début.

**Zone d'exécution :** uniquement `LBD_GestionCommerciale`, dans deux tables d'exercice préfixées `Ex18_`. Ne crée rien dans AdventureWorks2025.

## Travail demandé

1. **Modéliser** les entités `Offre` et `Abonnement`. Justifier pourquoi une FK seule dans `Client` ne suffit pas à représenter les souscriptions multiples. Inclure les cardinalités et la règle sur la date de début.
2. **Créer la table d'offres** `dbo.Ex18_Offre` : identifiant technique auto-généré, code unique Unicode, libellé obligatoire et mensualité `decimal(10,2)` non négative.
3. **Créer la table de souscriptions** `dbo.Ex18_Abonnement` : identifiant, FK client, FK offre, date de début obligatoire et contrainte `UNIQUE(ClientID, OffreID, DateDebut)`.
4. **Insérer les données** : offres `START` (12,90) et `PRO` (29,90), puis abonnement d'Ada à `PRO` au 20 janvier 2026. Utiliser les codes et l'e-mail pour rechercher les identifiants.
5. **Prouver le résultat** avec une requête affichant e-mail, code de l'offre, mensualité et date de souscription. Relancer le script de chargement sans doublon.

**Livrables :** `Projet06_Modele.md`, `Projet06_Installation.sql`, `Projet06_Recette.md` avec observations réelles de SSMS.

## Critères d'acceptation

- Le modèle autorise plusieurs offres par client et plusieurs clients par offre.
- Les identifiants des clients et des offres sont obtenus par des requêtes, jamais supposés égaux à 1 ou 2.
- Le prix mensuel négatif est interdit par une contrainte SQL, pas seulement par une consigne écrite.
- Un même triplet client–offre–date ne peut apparaître deux fois.
- Le chargement existe dans une **base de laboratoire distincte**, sans instruction de suppression.

> [!tip]- Indices
> **Conception :** place la FK client et la FK offre dans `Abonnement`, puis réfléchis à la différence entre une PK technique et une contrainte métier composée.
>
> **Création :** les contraintes `UNIQUE`, `CHECK` et `FOREIGN KEY` ont été vues au chapitre 17.
>
> **Chargement :** le chapitre 18 explique `INSERT ... SELECT`, `NOT EXISTS` et la recherche par clé métier.

> [!success]- Proposition de correction argumentée
> Le modèle ajoute `Ex18_Offre(OffreID, Code, Libelle, Mensualite)` et `Ex18_Abonnement(AbonnementID, ClientID, OffreID, DateDebut)`. `Ex18_Abonnement` réalise le lien plusieurs-à-plusieurs et distingue deux dates de souscription éventuelles d'un même couple client–offre. Ce choix ne gère pas encore résiliation ni chevauchements de périodes, volontairement hors périmètre.
>
> Le **script complet** `36 - Projet facultatif mini abonnement.sql` crée les deux tables dans cet ordre, applique les clés et contraintes, charge les deux offres, lie Ada à `PRO` à la date attendue et termine par une requête de contrôle. Les clauses `NOT EXISTS` rendent le chargement répétable dans un usage séquentiel ; les contraintes de base protègent l'intégrité même si un autre script tente une insertion concurrente.
>
> Requête de recette :
> ```sql
> USE [LBD_GestionCommerciale];
> SELECT c.Email, o.Code, o.Mensualite, a.DateDebut
> FROM dbo.Ex18_Abonnement AS a
> INNER JOIN dbo.Client AS c ON c.ClientID = a.ClientID
> INNER JOIN dbo.Ex18_Offre AS o ON o.OffreID = a.OffreID
> WHERE c.Email = N'ada.martin@example.test'
>   AND o.Code = N'PRO'
> ORDER BY a.DateDebut;
> ```
>
> La recette doit identifier Ada, l'offre `PRO`, 29,90 et la date `2026-01-20` après un premier chargement réussi. Elle ne prouve pas qu'une double souscription avec des **dates différentes** serait interdite : notre modèle l'autorise explicitement.

- [ ] **Projet facultatif 06 validé** : modèle justifié, deux tables créées, données chargées et recette reproductible. #suivi-sql-server-lbd

[[Chapitre 18 - Insérer des données de manière fiable|Prérequis]] · [[01 - Tableau de bord|Progression]]
