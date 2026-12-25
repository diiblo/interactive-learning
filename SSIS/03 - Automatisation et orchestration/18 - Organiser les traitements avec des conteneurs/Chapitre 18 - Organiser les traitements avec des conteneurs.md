---
title: "Chapitre 18 - Organiser les traitements avec des conteneurs"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-18]
---

# Chapitre 18 — Organiser les traitements avec des conteneurs

**Partie III — Automatisation et orchestration** · **Temps :** 1 h 45 + six ateliers · **Prérequis :** [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach]].

## Situation professionnelle

Le package multi-fichiers fonctionne, mais il commence à contenir de nombreux rectangles et flèches. Il devient difficile de comprendre quel ensemble prépare, charge et vérifie les données. Le **Sequence Container** regroupe des tâches logiquement liées ; sa valeur est d'organiser et de **piloter** un groupe.

**Objectif :** construire `CH18_Orchestration.dtsx`, lisible et réexécutable, sans modifier le résultat attendu : **3 fichiers, 21 lignes, 0 doublon**. Tu vas également mesurer les effets de portée des variables et de propagation des échecs.

## 1. Distinguer les conteneurs

| Objet | Rôle | Usage dans ce cours |
|---|---|---|
| Package | Point d'entrée et variables partagées | `CH18_Orchestration.dtsx` |
| Foreach Loop Container | Répète des tâches pour une collection | Un passage par CSV |
| Sequence Container | Regroupe des tâches en une unité visuelle et logique | Préparer + importer + vérifier |
| For Loop Container | Répète selon une condition et un compteur | Présentation seulement ; pas nécessaire pour trois fichiers |

Le Sequence Container **ne parcourt pas automatiquement** les fichiers et **n'apporte pas de transaction automatique**. Les options de transaction et leur compatibilité avec MSDTC demandent une configuration spécifique, hors de ce chapitre.

## 2. Dessiner le flux cible (20 min)

```text
CH18_Orchestration.dtsx
  └── FOREACH (taux_lot_*.csv, index 0 → User::FichierCourant)
        ├── SEQUENCE : Importer un fichier
        │       └─ ResetNb --Success--> PurgerFichier --Success--> DFT_Importer
        │
        ├── SEQUENCE : Vérifier le résultat
        │       └─ SQL_AuditSucces  [Success de « Importer un fichier »
        │                               ET User::NbChargees > 0]
        │
        └── SQL_JournalEchec  [Failure de « Importer un fichier »]
```

Les branches de journalisation **ne rendent pas automatiquement vert** un Sequence qui a échoué. Selon `MaximumErrorCount`, le conteneur parent ou le package peut s'arrêter ; ne promets pas une poursuite après échec sans la vérifier. En cas de difficulté, analyse d'abord le journal SSIS et l'état des exécutables.

**Variante pour mieux apprendre :** au lieu d'une Sequence `Vérifier le résultat`, tu peux inclure une tâche `SQL_VerifierNombre` qui vérifie avec `COUNT(*)` que les lignes SQL du fichier courant correspondent à `User::NbChargees` et déclenche une erreur sinon. Un script d'exemple est livré dans `01_extraits_execute_sql_tasks.sql`.

## 3. Refactoriser sans casser le fonctionnement (20 min)

1. Duplique `CH17_BoucleFichiers.dtsx` → `CH18_Orchestration.dtsx`.
2. Renomme les tâches selon un verbe explicite : `ResetNb`, `PurgerFichier`, `DFT_Importer`, `VerifierNombre`, `JournalSucces`, `JournalEchec`.
3. Dans `Foreach`, ajoute une Sequence `SEQ_PreparerEtImporter` et **déplace** les trois tâches à l'intérieur ; contrôle toutes les flèches après le déplacement.
4. Ajoute `SEQ_VerifierEtJournaliser` contenant `VerifierNombre` puis `JournalSucces`.
5. Lien de `SEQ_PreparerEtImporter` vers `SEQ_VerifierEtJournaliser` : `Success` **et** `User::NbChargees > 0`.
6. Ajoute une branche `Failure` vers `JournalEchec` si une erreur est remontée au conteneur d'import.
7. Conserve les sorties de conversion de données configurées au chapitre 17. Ne change ni schéma ni mapping métier : le but ici est **l'orchestration**.

Si tu préfères afficher explicitement le cas zéro, ajoute une tâche `JournalVide` avec `Success` **et** `NbChargees == 0`, suivant la méthode du chapitre 16.

## 4. Choisir la bonne portée (15 min)

- `User::FichierCourant` doit être visible à la fois depuis Foreach et depuis la propriété d'expression du Flat File Connection Manager. La portée **package** est ici le choix le plus simple.
- `User::NbChargees` est utilisé par Reset, Row Count et les tâches de contrôle, dans plusieurs sous-conteneurs. La portée **package** évite les erreurs de visibilité.
- Une variable créée *dans* `SEQ_PreparerEtImporter` peut ne pas être visible depuis `SEQ_VerifierEtJournaliser`. Un changement de conteneur modifie donc les possibilités d'accès.
- Une variable n'est pas un paramètre de package : les paramètres décrivent la configuration d'entrée, les variables stockent l'état d'exécution.

## 5. Ajouter un contrôle SQL réel (20 min)

La tâche `VerifierNombre` utilise un `Execute SQL Task`, OLE DB sur `SSIS_Lab`, avec deux paramètres `?` placés dans leur ordre : `0=FichierCourant` (String), `1=NbChargees` (Int32). Colle uniquement la requête prévue dans `01_extraits_execute_sql_tasks.sql` :

```sql
DECLARE @Fichier NVARCHAR(512) = ?;
DECLARE @Attendu INT = ?;
DECLARE @Observe INT =
  (SELECT COUNT(*) FROM dbo.TauxBatch_16_18 WHERE FichierSource=@Fichier);
IF @Observe <> @Attendu
    THROW 51618, N'Ecart entre Row Count et table SQL.', 1;
```

Il faut attendre la **réussite de cette tâche de contrôle** avant de journaliser `SUCCES`. Cela constitue une preuve plus solide qu'une flèche verte du Data Flow seule.

## 6. Valider et relancer (20 min)

- Lance avec **les seuls trois fichiers** de `Entree` : 7 + 8 + 6 = **21**.
- Exécute `03_controles_progressifs_16_18.sql`, puis `04_audit_final_16_18.sql` après une exécution complète du chapitre 18.
- Relance le même package sans changer les CSV : 21 lignes attendues dans la cible, et **nouveaux journaux** (une ligne de journal par exécution et fichier est normale).
- Observe l'impact d'un fichier invalide **sur un dossier de test distinct**, sans polluer le jeu de référence ; la suite après échec n'est pas garantie sans stratégie explicite.

## 7. Ce que tu ne dois pas encore faire

Ne mets pas `TransactionOption=Required` partout « pour être sûr » ; cela ne garantit rien sans prérequis et une analyse des transactions. Ne masque pas les erreurs avec `ForceExecutionResult=Success`. Ne réalise pas un archivage/destruction de fichiers d'entrée avant d'avoir validé le chargement SQL. Ces questions seront étudiées dans la suite du parcours.

**Compétence attendue :** expliquer la responsabilité de chaque conteneur, montrer le flux réel des trois fichiers et produire un contrôle SQL reproductible.

**Ateliers :** [[Atelier 18-01 - Dessiner l architecture des conteneurs]] · [[Atelier 18-02 - Regrouper la préparation et l import]] · [[Atelier 18-03 - Vérifier les portées]] · [[Atelier 18-04 - Valider chaque fichier dans SQL]] · [[Atelier 18-05 - Tester un échec sans le masquer]] · [[Atelier 18-06 - Rejouer le package structuré]].

[[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach|← Précédent]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence|Index]] · [[Défi 16-18 - Orchestrer trois fichiers|Défi final du lot]]
