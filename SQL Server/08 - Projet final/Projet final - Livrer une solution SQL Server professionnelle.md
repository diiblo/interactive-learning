---
title: "Projet final — Livrer une solution SQL Server professionnelle"
type: projet-final
parcours: sql-server-lbd
partie: 5
ordre: 1
prerequis: 32
obligatoire: true
tags: [sql-server, projet-final, validation, exploitation]
---

# Projet final — Livrer une solution SQL Server professionnelle

> [!info] Projet final — obligatoire
> [[Chapitre 32 - Importer exporter sauvegarder et surveiller|Dernier chapitre]] · [[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]]

**Contexte :** tu rejoins une équipe qui exploite une base commerciale. Elle attend une livraison complète, **reproductible, contrôlée et documentée**, et pas seulement un ensemble de requêtes qui « semble fonctionner ».

**Environnements :** `AdventureWorks2025` reste une base de consultation des exemples historiques. Tous les objets du projet sont créés uniquement dans `LBD_GestionCommerciale`. Aucun mot de passe ni sauvegarde réelle n'est inclus dans ce projet.

## Travail demandé

1. **Vérifier le modèle** : retrouver `Client`, `Produit`, `Commande`, `LigneCommande`, leurs clés, leurs contraintes et les relations. Documenter les risques de duplication.
2. **Produire un rapport de commandes** : une ligne par commande contenant numéro, date, statut, email client et montant. Les sommes sont calculées à partir des lignes existantes, pas du prix actuel du produit.
3. **Exposer un contrat d'appel** : créer une procédure `dbo.usp_LBD_Final_RapportCommande` acceptant un statut et un montant minimum, refusant les statuts inconnus et les seuils négatifs par `THROW`.
4. **Qualifier un import** : utiliser les six lignes de staging du chapitre 32 ; séparer les deux lignes acceptées des quatre anomalies et expliquer pourquoi elles ne sont pas insérées directement dans `dbo.Produit`.
5. **Limiter les permissions** : proposer un rôle de consultation des rapports ; utiliser le mécanisme vu au chapitre 31 dans le laboratoire, avec un utilisateur sans login si le formateur l'autorise.
6. **Mesurer une requête** : choisir un filtre du jeu `Ex30_ProduitPerf`, relever IO/plan et rédiger un diagnostic non spéculatif.
7. **Préparer l'exploitation** : décrire une stratégie de sauvegarde/restauration de test, un point de contrôle des rejets, un mode d'export et un journal des versions de scripts. Les actions DBA restent soumises à autorisation.

## Ordre de réalisation conseillé

| Étape | Livrable | Contrôle |
|---|---|---|
| 1 | `01_Architecture.md` | Tables et cardinalités cohérentes |
| 2 | `02_Rapports.sql` | Une ligne par commande avec ligne ; aucun double comptage |
| 3 | `03_API.sql` | Appels valides et deux erreurs nommées |
| 4 | `04_Import.sql` | Six lignes expliquées, seulement deux conformes |
| 5 | `05_Securite.md` | Rôle minimal, droits d'écriture exclus |
| 6 | `06_Performance.md` | Mesures et plans réels, limites signalées |
| 7 | `07_Exploitation.md` | Sauvegarde, restauration, export et incidents documentés |

## Tests d'acceptation

| Cas | Résultat attendu |
|---|---|
| `COM-001` (jeu initial) | Montant `99.30`, et non somme de prix catalogue courants |
| `COM-002` (jeu initial) | Montant `149.00` |
| Statut `Confirmee`, seuil 100 | Initialement `COM-002` seulement |
| Statut `Perdue` | Erreur `50330`, aucune écriture |
| Montant minimum négatif | Erreur `50331`, aucune écriture |
| Import initial | 2 lignes `OK`, 4 anomalies documentées |
| Permissions | Le rôle de consultation ne devient pas administrateur |
| Non-régression | Les commandes historiques et `AdventureWorks2025` sont intactes |

**Attention :** les chiffres de référence ne s'appliquent qu'au laboratoire initialisé sans modifications ultérieures. Si les ateliers précédents ont ajouté des commandes, le résultat doit être comparé à l’état actuel et les nouvelles lignes justifiées.

> [!question]- Projet final — Travail autonome
> Crée un dossier de livraison avec scripts ordonnés, jeux de test, sorties contrôlées et rapport d'exploitation. Le projet est considéré terminé lorsque chaque test d'acceptation a été vérifié et que les risques connus sont explicitement consignés.

> [!tip]- Indice
> La première sortie métier peut être une vue qui regroupe `Commande`, `Client` et `LigneCommande` par numéro, date, statut et email. La procédure n'a plus qu'à filtrer cette vue. Ne réutilise pas le prix courant de `Produit` pour recalculer une vente historique.

> [!success]- Corrigé et stratégie de validation
> Le fichier `83 - Projet final paquet de rapport et recette.sql` contient **une vue complète**, **une procédure complète** paramétrée et un appel positif de recette.
>
> Le calcul `SUM(l.Quantite * l.PrixUnitaire)` respecte le prix historique de la ligne. Les critères `@Statut` et `@Minimum` restent typés, testés avant le `SELECT`, et ne sont jamais concaténés dans du SQL dynamique.
>
> Les refus `50330` et `50331` sont proposés comme **tests négatifs à déclencher séparément**, sans modification des tables. Pour le volet import, réutilise les scripts `80`, `81`, `82` ; pour les droits, `78`, `79` ; pour la performance, `72` à `75`. La sauvegarde/restauration reste une procédure d'exploitation **à faire approuver puis tester dans un environnement dédié**.
>
> **Critère pédagogique :** la livraison explique pourquoi un résultat peut évoluer (nouvelles données, permissions, statistiques) et fournit suffisamment d'étapes pour être reproduite.

## Dossier de remise

Remets le code T-SQL, le schéma ou diagramme des relations, les relevés de tests, les erreurs attendues, un tableau des permissions, les mesures de performance issues de SSMS et une fiche de reprise. Aucun secret ni chemin de sauvegarde sensible ne doit être inclus.

- [ ] **Projet final validé** : architecture, rapports, sécurité, performance, import, recette et exploitation documentés. #suivi-sql-server-lbd

[[00 - Sommaire des pratiques professionnelles|Sommaire]] · [[01 - Tableau de bord|Progression]] · [[00 - Accueil|Accueil]]
