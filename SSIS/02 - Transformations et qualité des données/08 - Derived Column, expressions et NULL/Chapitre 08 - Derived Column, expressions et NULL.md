---
title: "Chapitre 08 - Derived Column, expressions et NULL"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-08]
---

# Chapitre 08 — Derived Column, expressions et NULL

> **Situation :** les 10 lignes conservées par la conversion sont exploitables techniquement, mais elles contiennent une devise vide, un taux négatif et un canal inconnu. Avant d'appliquer les règles métier, on veut uniformiser les chaînes et calculer des indicateurs, **sans effacer les anomalies**.

## Objectif observable

Créer `CH08_NettoyerEnrichir.dtsx` : réutiliser **Flat File → Data Conversion** du chapitre 07, puis deux transformations **Derived Column** pour produire `CodeDeviseNet`, `CanalNet`, `EcartTaux` et `MotifRejet`. Charger **10 lignes enrichies** et conserver les **2 rejets techniques**.

## 1. Pourquoi deux Derived Column ?

Une Derived Column peut **ajouter** une colonne ou **remplacer** une valeur. Elle évalue ses expressions sur les **colonnes d'entrée**, et non sur les nouvelles colonnes créées au même moment. Pour calculer `MotifRejet` à partir de `CodeDeviseNet` et `CanalNet`, utilise deux composants successifs.

```text
[Source] → [Data Conversion] → [Derived 1 : textes nets]
                                       ↓
                               [Derived 2 : écart et motif]
                                       ↓
                               [OLE DB : TauxEnrichis]
              [Data Conversion] --sortie erreur--> [RejetsTechniques]
```

## 2. Écrire des expressions SSIS (pas T-SQL)

Les expressions du pipeline ne sont **pas du SQL Server**. On écrit `==` pour comparer, `&&` pour « et », `||` pour « ou » et `? :` pour choisir une valeur. Une chaîne se met entre guillemets **doubles** (`"EUR"`). Les noms exacts des colonnes sont ceux visibles dans l'éditeur SSIS.

| Besoin | Exemple expression SSIS | Effet |
|---|---|---|
| Supprimer les espaces | `TRIM((DT_WSTR,20)Canal)` | `" WEB "` devient `"WEB"` |
| Majuscules | `UPPER((DT_WSTR,20)Canal)` | `"web"` devient `"WEB"` |
| Gérer un vrai NULL | `ISNULL(CodeDevise) ? "" : (DT_WSTR,10)CodeDevise` | renvoie une chaîne vide si NULL |
| Typage numérique | `(DT_NUMERIC,12,4)(ClotureNum - MoyenNum)` | écart calculé sur des nombres |
| Test de longueur | `LEN(CodeDeviseNet) != 3` | repère code vide ou trop long |

**NULL ≠ chaîne vide :** un `NULL` signifie valeur absente, `""` est une chaîne de zéro caractère. Un **champ vide de CSV** peut être traité différemment selon la configuration `RetainNulls` de Flat File Source ; ne présume pas qu'il arrive toujours comme NULL. Ici, nous normalisons les deux cas en chaîne vide avant le test de longueur. Une donnée métier absente reste **à rejeter**, pas à inventer.

## 3. Construire Derived 1 (15 min)

Crée `CH08_NettoyerEnrichir.dtsx` à partir d'une **copie** du pipeline 07 ; conserve une tâche SQL préalable qui vide **seulement** `TauxEnrichis` et `RejetsTechniques`. Ne travaille pas directement dans le package 07 validé.

Ajoute `DRV_NormaliserTextes` après Data Conversion. Dans **Derived Column**, choisis « Add as new column » :

**Nouvelle colonne `CodeDeviseNet` :**

```text
UPPER(TRIM(ISNULL(CodeDevise) ? "" : (DT_WSTR,10)CodeDevise))
```

**Nouvelle colonne `CanalNet` :**

```text
UPPER(TRIM(ISNULL(Canal) ? "" : (DT_WSTR,20)Canal))
```

La valeur d'entrée `eur` devient `EUR`, et ` web ` devient `WEB` (essaie la variante plus tard). Vérifie dans l'éditeur que le type de sortie est **Unicode** (`DT_WSTR`) avec longueur compatible avec les `NVARCHAR` des tables cibles. Si le fournisseur `Flat File Source` interprète le champ vide comme NULL, l'expression le traite sans planter.

## 4. Construire Derived 2 (15 min)

Ajoute `DRV_CalculerQualite`, **après** `DRV_NormaliserTextes`.

**`EcartTaux` :**

```text
(DT_NUMERIC,12,4)(ClotureNum - MoyenNum)
```

**`MotifRejet` :**

```text
LEN(CodeDeviseNet) != 3 ? "CODE_INVALIDE" :
(MoyenNum <= 0 || ClotureNum <= 0) ? "TAUX_NON_POSITIF" :
(CanalNet != "WEB" && CanalNet != "API" && CanalNet != "PARTNER") ? "CANAL_INCONNU" : "OK"
```

Ce sont **quatre branches du même opérateur conditionnel** `? :`. Si l'éditeur refuse les retours à la ligne, colle l'expression sur une seule ligne. Les parenthèses clarifient les tests.

| Ligne | CodeDeviseNet | CanalNet | MotifRejet |
|---|---|---|---|
| 6 | `""` | `WEB` | `CODE_INVALIDE` |
| 7 | `USD` | `API` | `TAUX_NON_POSITIF` |
| 12 | `USD` | `TEST` | `CANAL_INCONNU` |
| 1 | `EUR` | `WEB` | `OK` |

Le motif est calculé **sans retirer la ligne** : c'est le travail du chapitre 09. Les noms `MotifRejet` et `EcartTaux` apparaîtront dans le mappage OLE DB et dans la preuve SQL.

## 5. Charger et vérifier

Sur la sortie normale de Derived 2, mappe vers `dbo.TauxEnrichis` : `LigneI4` → `Ligne` ; `DateSQL` → `DateTaux` ; `MoyenNum` → `TauxMoyen` ; `ClotureNum` → `TauxCloture` ; les deux colonnes nettes, `EcartTaux` et `MotifRejet` vers les colonnes de même nom. La branche d'erreur technique reste branchée sur `dbo.RejetsTechniques`.

Exécute `07 - Ressources/07-09 - Qualité et conversions/SQL/02_verifications_07_09.sql` :

- 10 lignes en `TauxEnrichis`, 2 en `RejetsTechniques` ;
- `MotifRejet = OK` : **7** ; `CODE_INVALIDE` : **1** ; `TAUX_NON_POSITIF` : **1** ; `CANAL_INCONNU` : **1** ;
- pour la ligne 1, `EcartTaux = 0.0010` ; pour la ligne 3, `EcartTaux = -0.0100`.

**Erreurs fréquentes :** employer `IS NULL` comme en SQL au lieu de `ISNULL` dans SSIS ; faire référence à `CodeDeviseNet` dans le **même** Derived Column qui le crée ; utiliser la virgule comme séparateur décimal dans le fichier alors que l'exemple attend `.` ; concaténer un NULL sans contrôle.

## 6. Exercices

[[Atelier 08-01 - Nettoyer les codes de devise]] · [[Atelier 08-02 - Normaliser les canaux]] · [[Atelier 08-03 - Calculer les écarts]] · [[Atelier 08-04 - Distinguer NULL et chaîne vide]] · [[Atelier 08-05 - Construire le motif de rejet]] · [[Atelier 08-06 - Valider la table enrichie]]

**Validation :** tu peux expliquer pourquoi une anomalie métier reste dans les 10 lignes après ce chapitre et montrer les quatre motifs sur SQL Server.

[[Chapitre 07 - Comprendre les types de données SSIS|← Précédent]] · [[Chapitre 09 - Conditional Split et règles métier|Suivant →]] · [[Chapitre 07 - Comprendre les types de données SSIS|Sommaire]]
