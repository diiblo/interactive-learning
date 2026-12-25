---
title: "Chapitre 16 - Piloter les traitements avec les contraintes de précédence"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-16]
---

# Chapitre 16 — Piloter les traitements avec les contraintes de précédence

**Partie III — Automatisation et orchestration** · **Temps :** 1 h 45 + six ateliers · **Prérequis :** [[Chapitre 15 - Paramétrer les projets et les packages]] et Row Count du chapitre 14.

## Situation professionnelle

Un import de taux de change a terminé son Data Flow. Faut-il envoyer un bilan, indiquer que le fichier était vide ou lancer la procédure de diagnostic ? Un package exploitable **décide à partir de résultats vérifiés** ; une simple succession de tâches ne suffit pas.

**Objectif :** construire `CH16_Decisions.dtsx` avec trois issues distinctes et vérifiables : **chargé**, **vide**, **échec technique**. Toutes les écritures se font uniquement dans `SSIS_Lab`.

## 1. Comprendre ce qui déclenche une tâche

Les flèches du **Control Flow** sont des *Precedence Constraints* : elles ne déplacent aucune ligne, contrairement aux flèches du Data Flow. En reliant une tâche source à une autre, tu choisis la condition pour exécuter la seconde.

| Contrainte | Déclenchement | Exemple |
|---|---|---|
| `Success` (vert) | La tâche source a réussi | Charger après la purge SQL |
| `Failure` (rouge) | La tâche source a échoué | Conserver une trace d'échec |
| `Completion` (bleu) | La tâche source est finie, quel que soit son résultat | Exécuter une action de clôture, à manier avec prudence |
| `Expression and Constraint` | Le résultat de la tâche **et** un booléen sont satisfaits | Success **et** `NbChargees > 0` |

> Ne confonds pas « aucune ligne chargée » (une tâche Data Flow peut réussir) et « tâche en erreur ». Une flèche rouge ne détecte pas un fichier vide.

**Plusieurs liens vers une tâche :** SSIS propose les règles logiques AND/OR pour des contraintes entrantes multiples. Ici, nous créons trois sorties **différentes** depuis un seul Data Flow, sans les faire converger ; leur indépendance est intentionnelle.

## 2. Préparer le laboratoire (10 min)

1. Dans SSMS, vérifie le serveur et ouvre la base `SSIS_Lab` (pas `AdventureWorksDW2025`).
2. Exécute `07 - Ressources/16-18 - Orchestration et conteneurs/SQL/00_preparer_16_18.sql`. Les tables `dbo.TauxBatch_16_18` et `dbo.JournalBatch_16_18` doivent exister ; le script **n'efface pas** les données existantes.
3. Copie `07 - Ressources/16-18 - Orchestration et conteneurs/CSV/Entree/taux_lot_A.csv` et `07 - Ressources/16-18 - Orchestration et conteneurs/CSV/Tests/taux_test_vide.csv` dans deux dossiers Windows séparés, par exemple `C:\SSIS-Lab\16-18\Entree\` et `C:\SSIS-Lab\16-18\Tests\`.
4. Vérifie dans un éditeur de texte : `taux_lot_A.csv` possède 7 lignes de données ; le fichier vide contient **uniquement l'en-tête**.

Colonnes : `Ligne`, `CodeDeviseNet`, `DateTaux`, `TauxMoyen`, `TauxCloture`, `CanalNet`. Le jeu utilise des données **fictives** au format UTF-8, virgule, point décimal et date ISO.

## 3. Construire le flux de données (25 min)

Crée un package `CH16_Decisions.dtsx`. Variables de **portée package** :

| Variable | Type SSIS | Valeur initiale | Utilité |
|---|---|---|---|
| `User::FichierCourant` | String | chemin complet de `taux_lot_A.csv` | Source et provenance des lignes |
| `User::NbChargees` | Int32 | `0` | Nombre de lignes passant dans Row Count |

**Flat File Connection Manager :** configure-le une première fois sur le fichier A existant, avec en-tête et séparateurs corrects, en lisant les six champs comme texte. Dans `Properties > Expressions`, attribue à `ConnectionString` :

```text
@[User::FichierCourant]
```

Crée le Data Flow `DFT_Importer` :

```text
Flat File Source
   → Data Conversion (Ligne: DT_I4; DateTaux: DT_DBDATE;
                     TauxMoyen/TauxCloture: DT_NUMERIC(12,4);
                     textes: DT_WSTR adapté)
   → Derived Column (FichierSource = (DT_WSTR,512)@[User::FichierCourant])
   → Row Count (User::NbChargees)
   → OLE DB Destination (dbo.TauxBatch_16_18)
```

À la destination, **mappe les sept colonnes de métier + provenance** ; ne mappe pas `ChargeLe` (valeur par défaut SQL). Pour les conversions non valides, n'utilise pas `Ignore failure` : configure la sortie erreur pour diagnostiquer l'entrée, et dans cet atelier fais **échouer explicitement** le traitement si un fichier est mal formé. Le fichier vide ne doit générer aucune insertion.

## 4. Dessiner les décisions (25 min)

Dans le **Control Flow**, ajoute une `Expression Task` nommée `ReinitialiserCompteur` et indique :

```text
@[User::NbChargees] = 0
```

Ensuite `Execute SQL Task : PurgerFichier` (OLE DB sur `SSIS_Lab`) puis `DFT_Importer`. Relie les tâches par `Success`. Pour la purge, utilise la requête paramétrée du fichier `01_extraits_execute_sql_tasks.sql`, avec paramètre `0 = User::FichierCourant` (Input, type chaîne Unicode correspondant au fournisseur).

Après `DFT_Importer`, ajoute trois tâches SQL alimentant `dbo.JournalBatch_16_18`, avec **des valeurs `Etape = CH16`** :

```text
                                     /-- Success ET NbChargees > 0 --> SQL_JournalSucces
Reset -> PurgerFichier -> DFT_Importer --- Success ET NbChargees == 0 --> SQL_JournalVide
                                     \-- Failure ---------------------> SQL_JournalEchec
```

Sur les deux flèches vertes, double-clique et choisis `Evaluation operation = Expression and Constraint` (ou son libellé localisé), `Value = Success`, puis respectivement :

```text
@[User::NbChargees] > 0
@[User::NbChargees] == 0
```

La troisième flèche doit être **Failure**, sans expression. Les extraits SQL préparés indiquent les variables à mapper dans chaque tâche. Un journal d'échec en Control Flow ne remplace pas le diagnostic de la colonne en erreur ; il garde simplement l'identité du fichier concerné.

## 5. Tester les trois chemins (20 min)

**Cas A — fichier normal :** valeur de `User::FichierCourant` = chemin complet de A ; exécution attendue : 7 lignes dans la cible, journal `CH16/SUCCES/7`. Une seule des deux branches vertes doit se lancer.

**Cas B — fichier vide :** change uniquement `FichierCourant` pour le chemin du CSV à en-tête seul. `ReinitialiserCompteur` remet la variable à `0`; Data Flow réussit avec zéro ligne ; journal `CH16/VIDE/0`. **Aucune** ligne cible pour ce fichier.

**Cas C — erreur :** crée une copie du package de test ou utilise `Tests/taux_test_invalide.csv` qui contient `X` dans le champ `Ligne`. Observe l'erreur de conversion et la branche `Failure`. L'exécution globale peut rester en état d'échec, même si la journalisation d'échec réussit : c'est normal.

Contrôle les résultats dans `03_controles_progressifs_16_18.sql`. Ne revendique pas de réussite tant que le journal SQL et les lignes chargées n'ont pas été constatés.

## 6. Comprendre les pièges

- `Success` ne signifie pas `NbChargees > 0` ; une source vide peut réussir.
- Une flèche `Completion` vers le bilan « succès » produirait un faux positif après échec.
- Une Expression Task configurée hors de la boucle au chapitre 17 ne remettrait pas le compteur à zéro pour chaque fichier.
- Un fichier absent peut faire échouer la **validation avant l'exécution** du Data Flow : vérifier d'abord `ConnectionString` et `DelayValidation` lorsque le chemin est fixé dynamiquement.
- `COUNT(*)` en SQL est le vrai contrôle métier de la destination ; Row Count compte les lignes qui le **traversent**, pas celles effectivement confirmées par SQL en cas d'échec aval.

## 7. Mini-vérification

1. La flèche verte peut-elle se déclencher lorsque le CSV n'a que l'en-tête ? **Oui**, sans expression complémentaire.
2. Quelle syntaxe signifie « égal à zéro » dans une expression booléenne SSIS ? `==` (pas `=`).
3. Pourquoi filtrer `DELETE` par `FichierSource` ? Pour préserver les autres lots.

**Pratique obligatoire :** [[Atelier 16-01 - Dessiner les trois issues]] · [[Atelier 16-02 - Initialiser le compteur]] · [[Atelier 16-03 - Charger et journaliser le succès]] · [[Atelier 16-04 - Traiter un fichier vide]] · [[Atelier 16-05 - Observer un échec réel]] · [[Atelier 16-06 - Auditer les contraintes]].

[[Chapitre 15 - Paramétrer les projets et les packages|← Précédent]] · [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach|Suivant →]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence|Index]]
