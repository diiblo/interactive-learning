---
title: "Chapitre 32 — Importer exporter sauvegarder et surveiller"
type: chapitre
parcours: sql-server-lbd
partie: 5
ordre: 32
obligatoire: true
tags: [sql-server, t-sql, pratiques-professionnelles]
---

# Chapitre 32 — Importer exporter sauvegarder et surveiller

> [!info] Navigation
> [[Chapitre 31 - Protéger les données par les rôles et permissions|← Chapitre précédent]] · [[00 - Sommaire des pratiques professionnelles|Sommaire partie 5]] · [[01 - Tableau de bord|Progression]] · [[Projet final - Livrer une solution SQL Server professionnelle|Projet final →]]

**Mission métier :** recevoir un fichier de produits transmis par un partenaire, contrôler sa qualité, produire un export reproductible et préparer une livraison exploitable sans risquer la base de référence.

**Prérequis :** types et conversions (`07`), `GROUP BY` (`08`), `CASE` (`13`), `INSERT` (`18`), transactions (`21`), procédures (`24`), permissions (`31`). Le chapitre distingue explicitement les tâches de développeur et celles de DBA.

**Objectifs :** comprendre les limites d'un import brut ; construire une zone de réception (*staging*) ; détecter doublons et anomalies ; réaliser un export contrôlé ; lire l'historique des sauvegardes lorsqu'il est accessible ; préparer une recette et comprendre SQL Server Agent / SSIS sans présumer leur installation.

> [!warning] Protection des données
> Les scripts **80 à 83** ne touchent qu'à `Ex32_ImportProduit` et `Ex32_ProduitValide`, tables isolées de `LBD_GestionCommerciale`. **Aucun script fourni ne restaure une base ni ne lance une sauvegarde réelle.** Les opérations de sauvegarde et de planification nécessitent des autorisations et un environnement d'administration, à valider séparément avec un responsable.

## 1. Pourquoi charger directement un CSV est risqué

Un fichier extérieur peut contenir des prix impossibles, un champ manquant, des références répétées ou un type mal formé. `dbo.Produit` possède des contraintes métier ; envoyer brutalement le fichier dans cette table ferait échouer certains chargements ou introduirait une confusion sur les corrections à appliquer.

La stratégie professionnelle sépare trois étapes : **réception brute → qualification → insertion contrôlée**. Une table de réception conserve d'abord les valeurs comme texte, même lorsqu'elles devraient devenir des nombres. Cela permet d'identifier les erreurs sans perdre l'information initiale.

```text
CSV (échanges avec un tiers)
    ↓ import / simulation du fichier
Ex32_ImportProduit (tous les champs en texte)
    ↓ TRY_CONVERT + unicité + règles métier
Lignes OK / lignes rejetées avec motif
    ↓ approbation
Ex32_ProduitValide (table isolée de démonstration)
```

Le jeu fourni dans `09 - Ressources et laboratoires/Données/exemple-import-produits.csv` comprend **six lignes** : deux valides, deux avec la même référence, une avec prix non numérique et une avec prix négatif. La première pratique peut être faite **sans accès au système de fichiers du serveur** : le script 80 charge exactement ces lignes dans la zone de réception.

## 2. Construire une qualification explicite

```sql
USE [LBD_GestionCommerciale];
GO
WITH Converties AS (
    SELECT Reference, Libelle, PrixTexte,
           TRY_CONVERT(decimal(10,2), PrixTexte) AS Prix
    FROM dbo.Ex32_ImportProduit
), Comptees AS (
    SELECT Reference, Libelle, PrixTexte, Prix,
           COUNT(*) OVER (PARTITION BY Reference) AS Doublons
    FROM Converties
)
SELECT Reference, PrixTexte,
       CASE
           WHEN Prix IS NULL THEN N'Prix illisible'
           WHEN Prix < 0 THEN N'Prix négatif'
           WHEN Doublons > 1 THEN N'Référence en double'
           ELSE N'OK'
       END AS Diagnostic
FROM Comptees
ORDER BY Reference, PrixTexte;
```

`TRY_CONVERT` renvoie `NULL` lorsqu'une chaîne n'est pas convertible en décimal ; il ne faut pas confondre une erreur de conversion avec une vraie valeur de prix nulle. Ici la table contient du texte non nullable, donc nous avons volontairement choisi des cas simples. La priorité du `CASE` est **l'ordre des branches** : une ligne peut cumuler plusieurs défauts et ce classement n'en affiche qu'un. Pour un audit exhaustif, on enregistrerait plusieurs messages par ligne.

Sur le jeu de référence, `IMP-001` et `IMP-005` sont valides, les deux `IMP-002` sont doublonnées, `IMP-003` a un prix illisible et `IMP-004` est négatif.

## 3. Charger seulement les lignes approuvées

Le script 81 prépare `Ex32_ProduitValide` avec une contrainte de référence unique, puis sélectionne les lignes `OK`. La commande utilise un `NOT EXISTS` sur la **référence métier** pour supporter une relance de démonstration. On n'écrit **jamais automatiquement** ces importations dans `dbo.Produit` : toute intégration au catalogue de production nécessiterait un contrat, une gestion des doublons concurrents et une transaction appropriée.

```sql
WITH P AS (
    SELECT Reference, Libelle,
           TRY_CONVERT(decimal(10,2), PrixTexte) AS Prix
    FROM dbo.Ex32_ImportProduit
), Controle AS (
    SELECT *, COUNT(*) OVER (PARTITION BY Reference) AS N
    FROM P
)
SELECT Reference, Libelle, Prix
FROM Controle
WHERE Prix >= 0 AND N = 1
ORDER BY Reference;
```

La sélection finale retourne **deux références**, sauf modification volontaire du jeu de réception.

## 4. Importer un fichier physique depuis SSMS

Le moteur SQL Server lit les fichiers **depuis la machine du serveur**, qui peut être différente de ton poste. Ne déduis donc jamais le chemin du serveur à partir d'un chemin local Windows visible dans SSMS. Un `BULK INSERT` nécessite aussi des autorisations et un format (séparateur, encodage, délimiteurs, terminators, gestion des guillemets) adaptés.

Pour un exercice graphique, prépare un environnement autorisé et utilise **Tasks → Import Data** depuis SSMS (ou un outil ETL approuvé). Sélectionne un fichier CSV UTF‑8, vérifie son séparateur et affecte les colonnes à **des champs texte** de la zone de réception. L'assistant « Import Flat File » peut deviner des types incompatibles avec la ligne `abc` ; ne laisse pas une inférence automatique remplacer le contrôle. Si l'assistant ou les permissions d'importation sont absents, le script 80 fournit une voie entièrement SQL équivalente pour la suite des exercices.

## 5. Exporter : contenu, ordre et confidentialité

```sql
SELECT Reference, Libelle, PrixCatalogue
FROM dbo.Ex32_ProduitValide
ORDER BY Reference;
```

Dans SSMS, tu peux enregistrer les résultats avec **Save Results As** ou exporter via un mécanisme validé par ton organisation. Le choix de l'encodage, des séparateurs et de l'échappement doit être vérifié avant un envoi à un partenaire. **Un export n'est pas une sauvegarde** : il peut oublier les contraintes, les index, les transactions ou les objets de la base. Et une sortie CSV ne doit pas exposer de colonnes sensibles inutiles.

## 6. Sauvegarder et restaurer sont des responsabilités d'exploitation

Une sauvegarde SQL Server permet de préparer une **restauration** de la base, sous réserve de sa chaîne de sauvegardes, de son modèle de récupération, des fichiers nécessaires et des permissions. Pour un environnement de formation, demande à l'administrateur de configurer un chemin accessible **au compte de service SQL Server**, jamais une destination supposée. Ne lance pas `BACKUP DATABASE` ou `RESTORE DATABASE` depuis ce cours sur une instance partagée.

```sql
-- Contrôle informatif, sans opération de sauvegarde.
SELECT name, recovery_model_desc, state_desc
FROM sys.databases
WHERE name = N'LBD_GestionCommerciale';
```

Une vérification de fichier de sauvegarde (`RESTORE VERIFYONLY`) vérifie certains aspects de sa lisibilité, **pas la restauration complète ni la cohérence métier des données**. La vraie validation nécessite une **restauration de test sur une autre base ou instance**, conduite avec l'équipe compétente. Une sauvegarde n'a de valeur que si la restauration est pratiquée.

## 7. Surveillance, SQL Server Agent et SSIS

- **SQL Server Agent** peut planifier des tâches sur les éditions où il est disponible et autorisé. Les fonctionnalités exactes dépendent de l'édition et des services installés : vérifie-les, ne présume pas qu'un poste Express dispose de l'Agent.
- **SSIS** (*SQL Server Integration Services*) est une plateforme ETL permettant de concevoir des flux d'importation et de transformation. Ce cours n'exige pas d'installer SSIS ; il est présenté comme une voie professionnelle pour industrialiser le pipeline.
- Une supervision utile observe **succès/échec des tâches, durée, volume traité, nombre de rejets et fraîcheur des données**. Un « job terminé » n'est pas suffisant si la table résultante est vide ou invalide.
- **Query Store** (chapitre 30) suit des plans et statistiques de requêtes ; ce n'est pas un journal d'import ni un substitut aux sauvegardes.

## 8. Contrat de livraison

Pour livrer à une équipe : fournir le schéma attendu, un script d'initialisation, les permissions minimales, l'ordre d'exécution, des jeux de test, un rapport de rejets, une méthode de retour arrière et des preuves de restauration **si** la sauvegarde fait partie du mandat. Consigne le contexte exact du serveur et la version des scripts ; n'enregistre aucun secret.

**Sources techniques :** [Importer/exporter des données dans SQL Server](https://learn.microsoft.com/fr-fr/sql/integration-services/import-export-data/import-and-export-data-with-the-sql-server-import-and-export-wizard?view=sql-server-ver17) et [Sauvegarde/restauration SQL Server](https://learn.microsoft.com/fr-fr/sql/relational-databases/backup-restore/back-up-and-restore-of-sql-server-databases?view=sql-server-ver17).

## Ateliers d’application

### Atelier 1 — Inspecter les lignes reçues

> [!question]- Atelier 1 — Inspecter les lignes reçues
> Après le script 80, liste les références, libellés et prix bruts dans l’ordre des identifiants d’import.

**Résultat attendu :** Six lignes de réception, sans transformation silencieuse.

> [!tip]- Indice pour l'atelier 1
> La table `Ex32_ImportProduit` contient un identifiant d’import.

> [!success]- Corrigé expliqué — Atelier 1
> ```sql
> SELECT ImportID, Reference, Libelle, PrixTexte
> FROM dbo.Ex32_ImportProduit ORDER BY ImportID;
> ```
>
> **Pourquoi :** La réception conserve la chaîne `abc` telle quelle afin de pouvoir la rejeter avec une raison explicite.
>
> **À vérifier :** Le script 80 doit avoir été exécuté sur une table initialement vide.

### Atelier 2 — Convertir sans faire échouer la requête

> [!question]- Atelier 2 — Convertir sans faire échouer la requête
> Affiche chaque référence avec son prix converti en `decimal(10,2)` lorsqu’il est lisible.

**Résultat attendu :** `IMP-003` reçoit `NULL` pour le prix converti.

> [!tip]- Indice pour l'atelier 2
> Utilise `TRY_CONVERT`, pas `CAST` sur une entrée non fiable.

> [!success]- Corrigé expliqué — Atelier 2
> ```sql
> SELECT Reference, PrixTexte,
>        TRY_CONVERT(decimal(10,2), PrixTexte) AS PrixConverti
> FROM dbo.Ex32_ImportProduit ORDER BY ImportID;
> ```
>
> **Pourquoi :** Une chaîne non numérique ne fait pas échouer tout le rapport : elle devient un signal de rejet.
>
> **À vérifier :** Ne considère pas `NULL` comme un prix zéro.

### Atelier 3 — Repérer les références répétées

> [!question]- Atelier 3 — Repérer les références répétées
> Liste chaque référence et son nombre d’occurrences, uniquement lorsque ce nombre dépasse un.

**Résultat attendu :** `IMP-002` apparaît avec un total de 2.

> [!tip]- Indice pour l'atelier 3
> `GROUP BY` et `HAVING` suffisent.

> [!success]- Corrigé expliqué — Atelier 3
> ```sql
> SELECT Reference, COUNT(*) AS Occurrences
> FROM dbo.Ex32_ImportProduit
> GROUP BY Reference HAVING COUNT(*) > 1
> ORDER BY Reference;
> ```
>
> **Pourquoi :** L’agrégation détecte deux lignes métier portant la même clé : il faut les traiter avant insertion.
>
> **À vérifier :** Les deux lignes `IMP-002` ne doivent pas être automatiquement fusionnées.

### Atelier 4 — Qualifier chaque ligne

> [!question]- Atelier 4 — Qualifier chaque ligne
> Attribue à chaque ligne un statut parmi `Prix illisible`, `Prix négatif`, `Référence en double` et `OK`.

**Résultat attendu :** Deux `OK`, deux doublons, un prix illisible, un prix négatif.

> [!tip]- Indice pour l'atelier 4
> Combine CTE de conversion, `COUNT(*) OVER`, puis `CASE`.

> [!success]- Corrigé expliqué — Atelier 4
> ```sql
> WITH P AS (
>  SELECT ImportID, Reference, PrixTexte,
>         TRY_CONVERT(decimal(10,2), PrixTexte) AS Prix
>  FROM dbo.Ex32_ImportProduit
> ), C AS (
>  SELECT *, COUNT(*) OVER (PARTITION BY Reference) AS Nb
>  FROM P
> )
> SELECT ImportID, Reference,
>  CASE WHEN Prix IS NULL THEN N'Prix illisible'
>       WHEN Prix < 0 THEN N'Prix négatif'
>       WHEN Nb > 1 THEN N'Référence en double'
>       ELSE N'OK' END AS Diagnostic
> FROM C ORDER BY ImportID;
> ```
>
> **Pourquoi :** Le diagnostic sépare la conversion, la règle de prix positif et la clé métier dupliquée.
>
> **À vérifier :** Vérifie les six décisions une par une.

### Atelier 5 — Compter le rapport de rejets

> [!question]- Atelier 5 — Compter le rapport de rejets
> Compte les lignes par diagnostic, sans supposer qu’une liste affichée garantit la qualité.

**Résultat attendu :** OK 2 ; Référence en double 2 ; Prix illisible 1 ; Prix négatif 1.

> [!tip]- Indice pour l'atelier 5
> Réutilise la qualification via une troisième CTE puis `GROUP BY`.

> [!success]- Corrigé expliqué — Atelier 5
> ```sql
> WITH P AS (
>  SELECT Reference, TRY_CONVERT(decimal(10,2), PrixTexte) AS Prix
>  FROM dbo.Ex32_ImportProduit
> ), C AS (
>  SELECT *, COUNT(*) OVER (PARTITION BY Reference) AS Nb FROM P
> ), Q AS (
>  SELECT CASE WHEN Prix IS NULL THEN N'Prix illisible'
>              WHEN Prix < 0 THEN N'Prix négatif'
>              WHEN Nb > 1 THEN N'Référence en double'
>              ELSE N'OK' END AS Etat FROM C
> )
> SELECT Etat, COUNT(*) AS Lignes
> FROM Q GROUP BY Etat ORDER BY Etat;
> ```
>
> **Pourquoi :** Le regroupement donne des indicateurs de qualité exploitables dans une recette ou un suivi d’import.
>
> **À vérifier :** Total des quatre compteurs : 6.

### Atelier 6 — Préparer les lignes valides

> [!question]- Atelier 6 — Préparer les lignes valides
> Sélectionne les références conformes et leurs montants, sans les injecter dans le catalogue commercial historique.

**Résultat attendu :** Seulement `IMP-001` et `IMP-005`.

> [!tip]- Indice pour l'atelier 6
> `WHERE Prix >= 0` et unicité par fenêtre.

> [!success]- Corrigé expliqué — Atelier 6
> ```sql
> WITH P AS (
>  SELECT Reference, Libelle, TRY_CONVERT(decimal(10,2), PrixTexte) AS Prix
>  FROM dbo.Ex32_ImportProduit
> ), C AS (
>  SELECT *, COUNT(*) OVER (PARTITION BY Reference) AS Nb FROM P
> )
> SELECT Reference, Libelle, Prix FROM C
> WHERE Prix >= 0 AND Nb = 1 ORDER BY Reference;
> ```
>
> **Pourquoi :** La condition `Prix >= 0` exclut aussi `NULL` ; `Nb = 1` exclut les références ambiguës.
>
> **À vérifier :** L’insertion isolée et idempotente correspondante se trouve dans le script 81.

### Atelier 7 — Produire un export reproductible

> [!question]- Atelier 7 — Produire un export reproductible
> Écris la requête d’export des seules lignes acceptées, avec référence, libellé et montant dans un ordre stable.

**Résultat attendu :** Deux lignes, triées `IMP-001`, puis `IMP-005`, si script 81 exécuté.

> [!tip]- Indice pour l'atelier 7
> L’export part de `Ex32_ProduitValide`, pas de la zone de rejet.

> [!success]- Corrigé expliqué — Atelier 7
> ```sql
> SELECT Reference, Libelle, PrixCatalogue
> FROM dbo.Ex32_ProduitValide
> ORDER BY Reference;
> ```
>
> **Pourquoi :** L’ordre explicite permet de comparer des exports ; la table cible contient uniquement les données validées.
>
> **À vérifier :** SSMS : enregistrer le résultat comme fichier après vérification du séparateur et de l’encodage.

### Atelier 8 — Préparer une fiche de sauvegarde

> [!question]- Atelier 8 — Préparer une fiche de sauvegarde
> Vérifie le modèle de récupération et l’état de la base avant toute demande de sauvegarde ; explique pourquoi cela ne prouve pas l’existence d’une restauration testée.

**Résultat attendu :** Une ligne de métadonnées ; aucun fichier de sauvegarde créé.

> [!tip]- Indice pour l'atelier 8
> Consulte `sys.databases` : rien à modifier dans la base.

> [!success]- Corrigé expliqué — Atelier 8
> ```sql
> SELECT name, recovery_model_desc, state_desc
> FROM sys.databases
> WHERE name = N'LBD_GestionCommerciale';
> ```
>
> **Pourquoi :** Le modèle de récupération informe la stratégie de sauvegarde ; il ne prouve ni la présence d’un fichier, ni sa validité, ni une restauration réussie.
>
> **À vérifier :** Livrable complémentaire : procédure de restauration de test à faire valider par un administrateur.

## Pour aller plus loin

Passe au [[Étape 24 - Préparer une livraison et contrôler un import|jalon 24]]. Les laboratoires associés sont détaillés dans [[Laboratoires professionnels - Temporaire performance droits et exploitation|le guide des scripts 68 à 83]].

- [ ] **Chapitre 32 validé** : démonstrations comprises, huit ateliers réalisés et résultats contrôlés dans SSMS. #suivi-sql-server-lbd

[[00 - Sommaire des pratiques professionnelles|Sommaire de la partie 5]] · [[01 - Tableau de bord|Progression]]
