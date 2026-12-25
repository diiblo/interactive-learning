---
title: "Chapitre 11 - Fusionner et rapprocher plusieurs sources"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-11]
---

# Chapitre 11 — Fusionner et rapprocher plusieurs sources

> **Situation :** la sortie du Lookup est volontairement divisée en 2 tables. Un service de contrôle livre, de son côté, un CSV de taux à comparer. Tu dois reconstituer le flux, rapprocher les lignes et signaler ce qui manque de part et d'autre.

## Compétence à démontrer

Construire `CH11_RapprocherSources.dtsx` : une source **métier de 7 lignes**, un fichier de **7 lignes de contrôle**, un `Merge Join FULL OUTER`, et **8 lignes de résultat** : 6 appariées, une uniquement source (9), une uniquement contrôle (99).

## 1. Ne pas confondre les composants

| Composant | Objectif | Tri requis ? |
|---|---|---|
| **Union All** | empile les lignes de plusieurs flux, même forme de colonnes | non |
| **Merge** | réunit deux flux déjà triés en conservant leur ordre | oui |
| **Merge Join** | rapproche des lignes de deux flux via une clé commune | oui, **sur les deux entrées** |
| **Lookup** | enrichit chaque ligne d'un flux à partir d'une référence | pas de tri obligatoire |

`UNION ALL` empile des lignes ; `Merge Join` produit une **correspondance entre deux lignes**. Un `FULL OUTER JOIN` rend aussi visibles les clés présentes d'un seul côté.

## 2. Charger la seconde source CSV (15 min)

Le fichier `07 - Ressources/10-12 - Rapprochements et agrégations/CSV/controle_taux_11.csv` est fourni :

```csv
Ligne,TauxControle
1,1.0750
2,1.0000
3,1.1190
4,1.0650
5,0.8800
8,0.0090
99,9.9999
```

Dans le **Control Flow** :

1. `Execute SQL Task` : purger `dbo.ControleTauxExterne` et `dbo.TauxRapproches` uniquement.
2. `Data Flow Task - Charger CSV controle` : Flat File Source (virgule, en-tête, page de codes appropriée, `.` décimal) → Data Conversion (`Ligne` → `DT_I4`, `TauxControle` → `DT_NUMERIC(12,4)`) → OLE DB Destination `dbo.ControleTauxExterne`.
3. `Data Flow Task - Rapprocher` : exécuter après réussite du chargement.
4. Tester `SELECT COUNT(*) FROM dbo.ControleTauxExterne;` → 7 avant de poursuivre.

**Consigne :** ne remplace pas `1.1190` en ligne 3 ; c'est un écart volontaire à découvrir au contrôle, pas une coquille.

## 3. Reconstituer la source métier (10 min)

Après CH10, la table `TauxAvecReference` a **6** lignes et `TauxSansReference` en a **1**. Deux approches :

- **Ici, à privilégier pour voir Union All :** deux OLE DB Source séparées, toutes deux limitées à `Ligne AS LigneSource, TauxMoyen AS TauxSource`, puis **Union All**. Mets chaque entrée sur les mêmes colonnes de sortie ; chaque ligne passe une fois.
- **Équivalent SQL à comparer :** une seule OLE DB Source avec le `UNION ALL` du fichier `06_source_commune_exemples.sql` (bloc CH11 SOURCE A). Ce mode a la même sémantique de ligne, sans composant Union All visible.

La seconde entrée indépendante est `dbo.ControleTauxExterne`, lue via :

```sql
SELECT Ligne AS LigneControle, TauxControle
FROM dbo.ControleTauxExterne;
```

## 4. Brancher Sort puis Merge Join (15 min)

```text
[Ref 6] ─┐
         [Union All] → [Sort sur LigneSource ↑] ──┐
[Sans 1] ┘                                         [Merge Join FULL] → [Derived Column Statut] → [OLE DB TauxRapproches]
[CSV → table 7] → [OLE DB Source] → [Sort sur LigneControle ↑] ─┘
```

1. Ajoute un **Sort** sur chaque entrée du Merge Join. Sélectionne la **clé entière** `LigneSource` ou `LigneControle`, `Sort type = Ascending`, `Sort order = 1`. La clé doit être unique dans notre jeu.
2. Dans Merge Join, choisis **Full outer join**. Relie les colonnes triées `LigneSource` et `LigneControle` (leurs types SSIS doivent être identiques).
3. Dans la sortie, coche `LigneSource`, `TauxSource`, `LigneControle`, `TauxControle` ; garde ces alias exacts.
4. En **Derived Column** crée :

```text
LigneFinale = ISNULL(LigneSource) ? LigneControle : LigneSource
Statut     = ISNULL(LigneSource) ? "CONTROLE_SEUL" : (ISNULL(LigneControle) ? "SOURCE_SEULE" : "APPARIE")
```

5. `Statut` doit être un texte Unicode avec une longueur d'au moins **13 caractères** (`CONTROLE_SEUL`) ; vérifie la longueur inférée par l'éditeur et ajuste le cast `(DT_WSTR,20)` si nécessaire.
6. Mappe les 6 champs vers `dbo.TauxRapproches`: `LigneFinale` → `Ligne`, `LigneSource`, `LigneControle`, `TauxSource`, `TauxControle`, `Statut`. Dans la destination, les champs de côté absent restent `NULL`.

**Important :** Merge Join n'a **pas** de sortie d'erreur. Une incompatibilité de métadonnées ou un tri invalide se corrige en amont ; il ne faut pas « rediriger les rejets » comme sur Data Conversion.

## 5. Lire le résultat et prouver le rapprochement (10 min)

| Ligne | Présence source | Présence contrôle | Statut | Détail |
|---:|---|---|---|---|
| 1,2,3,4,5,8 | oui | oui | `APPARIE` | 6 lignes |
| 9 | oui | non | `SOURCE_SEULE` | absent du fichier de contrôle |
| 99 | non | oui | `CONTROLE_SEUL` | absent du flux métier |

**Total 8** = 6 + 1 + 1. Pour les 6 appariées, on peut calculer l'écart des taux dans SSMS :

```sql
SELECT Ligne, ABS(TauxSource - TauxControle) AS Ecart
FROM dbo.TauxRapproches WHERE Statut = N'APPARIE';
```

Le seul écart non nul prévu est **ligne 3 = 0.0010**. Ne le confonds pas avec un défaut de jointure : la clé existe des deux côtés, mais les valeurs diffèrent.

## 6. Variante et diagnostic

`controle_taux_11_variante.csv` ajoute la ligne 9. Après purge contrôlée, import et relance CH11 : **7 APPARIE + 0 SOURCE_SEULE + 1 CONTROLE_SEUL = 8**. Pour valider le lot, revenir au fichier **de base** ; sinon `04_audit_strict_10_12.sql` échouera volontairement.

Un résultat « 7 appariées » inattendu signifie souvent que la variante est encore connectée. Un résultat « 0 ligne » peut révéler le non-chargement de la table CSV. Un message de tri signifie qu'il faut vérifier les deux Sort ; **ne pas seulement cocher `IsSorted=true` sur une source non ordonnée**.

## 7. Mise en pratique

[[Atelier 11-01 - Choisir le bon composant]] · [[Atelier 11-02 - Charger le contrôle CSV]] · [[Atelier 11-03 - Réunir les sorties Lookup]] · [[Atelier 11-04 - Trier et joindre]] · [[Atelier 11-05 - Diagnostiquer les écarts]] · [[Atelier 11-06 - Tester la variante du contrôle]].

**Porte de sortie :** tu distingues empilement, jointure, lignes sans partenaire et valeurs divergentes. Les **8 résultats** sont prouvés en SQL.

[[Chapitre 10 - Enrichir les données avec Lookup|← Précédent]] · [[Chapitre 12 - Trier, agréger et compter|Suivant →]]
