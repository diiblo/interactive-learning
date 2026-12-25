---
title: "Chapitre 26 - Alimenter un entrepôt décisionnel"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-26]
---

# Chapitre 26 — Alimenter un entrepôt décisionnel

**Partie V — Data Warehouse et pratiques avancées** · **Durée indicative :** 3 h + 6 ateliers · **Prérequis :** [[Chapitre 25 - Rendre les ETL fiables et relançables]], [[Chapitre 10 - Enrichir les données avec Lookup]], [[Chapitre 12 - Trier, agréger et compter]].

## Situation professionnelle

Le Projet 03 fournit 21 observations de taux de change. Les analystes veulent étudier les taux **par date, devise et canal** sans relire chaque CSV ni refaire les jointures. Tu vas créer un **mini entrepôt en étoile** dans `SSIS_Lab` : trois dimensions et une table de faits.

**Livrable :** le package `CH26_AlimenterDW.dtsx`, les tables `DW26_DimDevise`, `DW26_DimDate`, `DW26_DimCanal`, `DW26_FactTaux`, puis un contrôle des **21 faits attendus** si le Projet 03 a réellement chargé les CSV de référence.

## 1. Fixer le grain avant de créer une table (15 min)

**Grain de la table de faits :** une **ligne issue d'un fichier source**, identifiée par `(FichierSource, Ligne)`. Il existe des observations identiques dans les CSV A et B : elles sont **conservées** car ce sont deux occurrences source distinctes. Il serait incorrect de déclarer `(DateTaux,Devise)` unique dans cette démonstration.

```text
                 DW26_DimDate
                      │
DW26_DimDevise ── DW26_FactTaux ── DW26_DimCanal
             (une ligne par fichier+ligne)
```

- **Dimensions** : décrivent les axes (devise, date, canal). Elles ont des clés de substitution, par ex. `DeviseKey`.
- **Faits** : stockent les mesures `TauxMoyen` et `TauxCloture`, leurs clés étrangères et l'identité de l'événement source.
- **Clés métier** : `CodeDeviseNet`, `DateTaux`, `CanalNet`. Elles servent au Lookup.

Le **taux de change est une mesure non additive** : tu peux calculer une moyenne ou un écart sur un ensemble choisi, mais **ne somme pas les taux** comme un chiffre d'affaires.

## 2. Préparer les tables du mini-entrepôt (20 min)

Exécute `07 - Ressources/25-27 - Fiabilité et Data Warehouse/SQL/05_26_creer_etoile.sql` dans SSMS sur `SSIS_Lab`. Ce script ne supprime pas tes données de Projet 03 et crée quatre nouvelles tables préfixées `DW26_`. Garde les tables sources intactes. Consulte ensuite les clés et relations dans SSMS ; vérifie notamment l'unicité `(FichierSource,Ligne)` dans `DW26_FactTaux`.

**Dimensions attendues après remplissage** sur les CSV canonisés : **6 devises** (EUR, USD, CHF, GBP, JPY, CAD), **8 dates distinctes**, **3 canaux** (WEB, API, PARTNER). Ces nombres se déduisent des **21** lignes sources ; ils ne prouvent pas à eux seuls la réussite d'un package.

## 3. Charger les dimensions avant les faits (35 min)

Dans SSDT, clone le projet de laboratoire et crée `CH26_AlimenterDW.dtsx` :

1. `SQL_VerifierSource` : échoue si `dbo.TauxProjet03` est absente ou vide ; ne crée pas de faits à partir de rien.
2. `DFT_DimDevise` : OLE DB Source `SELECT DISTINCT CodeDeviseNet FROM dbo.TauxProjet03` ; Lookup sur `dbo.DW26_DimDevise` (jointure `CodeDeviseNet`), **No Match Output** vers insertion des codes absents. Pour ajouter un libellé initial, reprends le CSV `07 - Ressources/25-27 - Fiabilité et Data Warehouse/CSV/Dimensions/devise_reference_26.csv` et fais un Lookup sur ce petit référentiel avant insertion.
3. `DFT_DimDate` : extraire les dates distinctes et calculer `DateKey = AAAAMMJJ` ; Lookup sur `dbo.DW26_DimDate` ; n'insérer que les dates absentes.
4. `DFT_DimCanal` : même principe avec `CanalNet` et `DW26_DimCanal`.
5. Exécuter les **trois Data Flows des dimensions**, puis `DFT_FactTaux` **uniquement sur Success** des trois chargements. Trois liens indépendants successifs, ou un conteneur de dimensions validées suivi du fait.

Ne mets pas toutes les mises à jour dans un seul `OLE DB Command` par ligne : l'objectif est un flux lisible et mesurable. Pour les petits fichiers fournis, Lookup + OLE DB Destination suffit.

## 4. Résoudre les clés étrangères des faits (30 min)

`DFT_FactTaux` : OLE DB Source sur `TauxProjet03` → Lookup `DW26_DimDevise` par code → Lookup `DW26_DimDate` par date (ou `DateKey`) → Lookup `DW26_DimCanal` par canal → OLE DB Destination `DW26_FactTaux`.

**Conserve** dans le flux `FichierSource,Ligne,TauxMoyen,TauxCloture`. Ne transforme pas les deux devises de même jour venant de sources différentes en doublons métier : le grain reste fichier + numéro de ligne. Dirige tout **Lookup sans correspondance** vers une sortie de rejet documentée ; **ne remplace pas** silencieusement une clé absente par zéro.

Pour la relance : sur une **cible de laboratoire seulement**, la version pédagogique `07_26_solution_chargement.sql` remplace atomiquement la photographie des 21 faits en SQL (`DELETE` + `INSERT` dans une transaction). Dans SSIS, utilise une **table de transit des faits ou une publication transactionnelle** et effectue les contrôles **avant** de remplacer la cible. Un `TRUNCATE` isolé suivi de Data Flow peut laisser une cible vide en cas d'échec.

## 5. Prouver les volumes et la qualité (20 min)

Avec `07 - Ressources/25-27 - Fiabilité et Data Warehouse/SQL/08_26_controles_lecture.sql`, vérifie après le vrai chargement :

| Contrôle | Attendu avec les CSV fournis |
|---|---:|
| Lignes source `TauxProjet03` | 21 |
| `DW26_DimDevise` | 6 |
| `DW26_DimDate` | 8 |
| `DW26_DimCanal` | 3 |
| `DW26_FactTaux` | 21 |
| Faits sans dimension | 0 (FK + contrôle jointures) |
| Faits dupliqués sur `(FichierSource,Ligne)` | 0 |

Exécute aussi une analyse : moyenne `TauxMoyen` **par devise** et nombre d'observations par canal. Explique pourquoi la moyenne mélange éventuellement plusieurs dates et fichiers : une mesure n'a du sens qu'avec un grain et un périmètre explicites.

## 6. Lire AdventureWorksDW2025 sans le modifier (15 min)

`07 - Ressources/25-27 - Fiabilité et Data Warehouse/SQL/09_26_adventureworks_lecture.sql` vérifie la présence d'`AdventureWorksDW2025`, puis explore (en lecture seule) `DimDate`, `DimCurrency` et `FactCurrencyRate` **si elles existent** sur ton installation. Compare les colonnes dimensionnelles et les clés des faits avec ton mini entrepôt. Si la base ou les tables sont absentes, **documente cette absence** ; le mini DW26 reste autonome.

## 7. Erreurs à reconnaître

- Charger une **table de faits avant les dimensions** : échec de FK ou clé inconnue.
- **Agréger le fait trop tôt** : perdre le grain des lignes source, donc rendre les reprises indémontrables.
- Laisser les dimensions doubler leurs clés métier : les Lookup deviennent ambigus.
- Assimiler `DateKey` (entier de dimension) à une date SQL de type `DATE`.
- Relancer sans stratégie : unique constraint violation, ou vidage préalable non transactionnel.

**Ateliers :** [[Atelier 26-01 - Définir le grain du fait]] · [[Atelier 26-02 - Créer le schéma en étoile]] · [[Atelier 26-03 - Charger la dimension devise]] · [[Atelier 26-04 - Alimenter dates et canaux]] · [[Atelier 26-05 - Charger les faits avec Lookup]] · [[Atelier 26-06 - Prouver les volumes du DW]].

**Suite :** [[Chapitre 27 - Gérer l’évolution des dimensions]] · [[Chapitre 25 - Rendre les ETL fiables et relançables]].
