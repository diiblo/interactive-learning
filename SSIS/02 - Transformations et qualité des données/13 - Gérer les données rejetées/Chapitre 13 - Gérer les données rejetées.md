---
title: "Chapitre 13 - Gérer les données rejetées"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-13]
---

# Chapitre 13 — Gérer les données rejetées

> **Situation professionnelle.** Tu récupères 12 taux depuis un CSV : 7 sont acceptés, 3 échouent à une règle métier, 2 ne se convertissent pas. Après enrichissement, 1 des 7 taux est valide mais sa devise n'est pas dans la référence. La mission : enregistrer **toutes** les exceptions sans les mélanger ni perdre leur origine.

## Résultat à produire

Construire `CH13_CentraliserRejets.dtsx` et obtenir **6 enregistrements distincts** dans `dbo.RejetsCentralises` pour le lot `CH13_BASE` : 2 `TECHNIQUE` (lignes 10, 11), 3 `METIER` (6, 7, 12), 1 `REFERENCE` (8). La devise JPY est une **absence de référence**, pas une erreur de conversion.

## 1. Trois catégories, trois traitements (10 min)

| Type | Déclencheur | Où le détecter ? | Information à garder |
|---|---|---|---|
| Technique | Conversion/troncature impossible | **Error Output** du composant Data Conversion | valeurs brutes, `ErrorCode`, `ErrorColumn` |
| Métier | Valeur typée contraire à une règle | `Derived Column` → `Conditional Split` | ligne, motif explicite (`Code vide`, `Taux <= 0`, `Canal inconnu`) |
| Référence | Clé absente du référentiel | **Lookup No Match Output** | code recherché, date, source, statut « référence absente » |

Un `Failure` dans le **Control Flow** décrit l'état d'une **tâche**, et non une ligne rejetée dans le **Data Flow**. `ErrorColumn` est un **identifiant de lignage** du composant (et peut être 0), pas un numéro de colonne CSV stable. Les noms de colonnes se retrouvent dans les métadonnées/logs, pas par une formule sur cet identifiant.

## 2. Préparer le laboratoire (10 min)

1. Dans `SSIS_Lab`, exécute `07 - Ressources/13-15 - Rejets, variables et paramètres/SQL/01_verifier_sources_13_15.sql`. Attendu **CH09 : 2 rejets techniques, 3 métier ; CH10 : 1 devise sans référence**.
2. Si ces volumes ne sont pas présents, **rejoue CH09 puis CH10 depuis leurs fichiers de base** en respectant leurs purges ciblées ; ne fabrique pas les lignes en SQL pour masquer un package manquant.
3. Exécute `00_creer_tables_13_15.sql` : création conditionnelle de la table cible, puis de la vue `dbo.vRejetsSourceCH13`. La vue harmonise le **schéma**, pas le **motif**.
4. Ouvre `03_requetes_source_13_15.sql` ; exécute la requête de la vue et vérifie les six lignes, **avant** la construction du package.

## 3. Première expérience : le véritable Error Output (15 min)

Dans une **copie** de `CH09_TrierLignes.dtsx` :

1. Ouvre **Data Flow**, puis la transformation **Data Conversion**.
2. Sur la ou les conversions susceptibles d'échouer, règle les options `Error` et `Truncation` sur **Redirect row** (ne pas confondre avec `Ignore failure`).
3. Relie la **sortie rouge** à un Data Viewer, puis à `dbo.RejetsTechniques` avec les colonnes *d'origine*, `ErrorCode`, `ErrorColumn`. Les conversions réussies restent sur le chemin normal.
4. Exécute sur le CSV `taux_change_07_09.csv` **de base** : les lignes 10 (`N/A` comme taux) et 11 (date impossible) doivent être visibles et conservées.
5. En cas de problème de mappage, vérifie les types des colonnes d'origine (`DT_STR`/`DT_WSTR`) et la largeur des champs en destination. **Ne mappe pas** le résultat d'une conversion qui vient précisément d'échouer.

**Pourquoi ne pas les ignorer ?** `Ignore failure` peut laisser continuer un flux sans provenance compréhensible ; une sortie d'erreur rend le diagnostic et la reprise auditables.

## 4. Construire la centralisation (20 min)

```text
Control Flow
[Execute SQL Task - purge du lot CH13_BASE] --Success--> [Data Flow - centraliser]

Data Flow
[OLE DB Source - dbo.vRejetsSourceCH13]
        --> [Derived Column - LotId = "CH13_BASE"]
        --> [OLE DB Destination - dbo.RejetsCentralises]
```

**La source unique est volontaire** : l'exercice de ce chapitre porte sur le contrat commun et l'audit. Les flux d'origine restent dans les packages 09 et 10, avec leurs sorties d'erreur et de non-correspondance.

- Dans le **Execute SQL Task**, connexion OLE DB à `SSIS_Lab`, colle seulement :

```sql
DELETE FROM dbo.RejetsCentralises WHERE LotId = N'CH13_BASE';
```

- Dans le **OLE DB Source**, Data access mode `SQL command`, sans `GO` :

```sql
SELECT TypeRejet, LigneSource, CodeDeviseBrut, DateTauxBrute,
       TauxMoyenBrut, Motif, ErrorCode, ErrorColumn
FROM dbo.vRejetsSourceCH13;
```

- Dans **Derived Column**, ajoute une nouvelle colonne `LotId` avec l'expression SSIS `"CH13_BASE"`. Une variable de lot arrivera au chapitre 14.
- Dans la destination, mappe les **9 colonnes** ; ne mappe pas `DateRejet` (`SYSUTCDATETIME()` par défaut). Vérifie que `ErrorCode` et `ErrorColumn` acceptent `NULL` pour les catégories non techniques.

> **Provenance :** les valeurs `TypeRejet`, `Motif` et la ligne d'origine doivent rester consultables même si les composants d'amont évoluent. Ne remplace pas une erreur technique par un motif métier générique.

## 5. Audit et relance (10 min)

Exécute le SQL suivant après le package :

```sql
USE SSIS_Lab;
SELECT TypeRejet,COUNT(*) AS Nombre
FROM dbo.RejetsCentralises WHERE LotId=N'CH13_BASE'
GROUP BY TypeRejet ORDER BY TypeRejet;
SELECT LigneSource,TypeRejet,Motif,ErrorCode,ErrorColumn
FROM dbo.RejetsCentralises WHERE LotId=N'CH13_BASE'
ORDER BY TRY_CONVERT(INT,LigneSource);
```

Résultat attendu : `TECHNIQUE=2`, `METIER=3`, `REFERENCE=1` ; lignes 6,7,8,10,11,12. **Rejoue le même package** : résultat identique grâce à la purge ciblée. Une nouvelle ligne hors référentiel ne doit jamais réduire le total des lignes traitées.

**Lien au fil rouge AdventureWorks :** [[Extension - Explorer AdventureWorksDW2025 en lecture seule]] (requêtes en lecture seule).

## 6. Pièges usuels

- « Package vert » ≠ qualité des données prouvée ; il faut comparer entrées / sorties / rejets.
- `ErrorColumn` varie avec les métadonnées ; ne le fige pas comme identifiant métier.
- Une erreur de connexion ou une panne SQL n'est pas une « ligne métier rejetée ».
- **Jamais** de suppression des tables CH09/CH10 dans le package de centralisation.

## À toi de jouer

[[Atelier 13-01 - Reconstituer les volumes]] · [[Atelier 13-02 - Capturer Error Output]] · [[Atelier 13-03 - Garder les règles métier]] · [[Atelier 13-04 - Distinguer les absences Lookup]] · [[Atelier 13-05 - Centraliser sans perdre la cause]] · [[Atelier 13-06 - Contrôler les six rejets]]

[[Chapitre 12 - Trier, agréger et compter|← Précédent]] · [[Chapitre 13 - Gérer les données rejetées|Index]] · [[Chapitre 14 - Utiliser les variables SSIS|Suivant →]]
