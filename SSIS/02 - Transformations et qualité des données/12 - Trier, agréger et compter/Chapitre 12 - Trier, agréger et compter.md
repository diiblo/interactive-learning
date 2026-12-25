---
title: "Chapitre 12 - Trier, agréger et compter"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-12]
---

# Chapitre 12 — Trier, agréger et compter

> **Situation :** le chapitre 11 produit 8 lignes rapprochées. Le responsable du contrôle qualité ne veut pas lire tous les détails : il souhaite un **bilan par statut**, tout en gardant la capacité de retrouver chaque ligne derrière un chiffre.

## Compétence à démontrer

Construire `CH12_SyntheseQualite.dtsx` et remplir `dbo.SyntheseStatut` avec **3 groupes** : `APPARIE=6`, `SOURCE_SEULE=1`, `CONTROLE_SEUL=1`. Prouver que le **Row Count avant l'agrégation vaut 8**, après **3**, et que la somme des groupes revient à **8**.

## 1. Sort, Aggregate et Row Count : trois responsabilités distinctes

- **Sort** : ordonne les **lignes** sur une ou plusieurs colonnes ; ne calcule aucune somme et ne supprime aucun doublon si l'option de suppression n'est pas activée.
- **Aggregate** : réduit un ensemble de lignes en **groupes** et exécute `Group by`, `Count`, `Sum`, `Average`, etc. ; seuls les champs agrégés ou groupés ressortent.
- **Row Count** : compte les lignes qui **traversent le composant** et stocke le résultat final dans une **variable SSIS**. La variable n'est à consulter **qu'après** la fin du flux.

**Point de vigilance :** Aggregate **n'a pas besoin d'un Sort préalable** pour fonctionner. Nous ajoutons Sort ici pour pratiquer le tri et observer que le regroupement change le nombre de lignes, non le tri.

## 2. Préparer les variables et la destination (10 min)

1. Contrôle les 8 lignes de `dbo.TauxRapproches` (après CH11 avec **le CSV de base**).
2. Dans le Control Flow, ajoute un `Execute SQL Task` pour `TRUNCATE TABLE dbo.SyntheseStatut;`, uniquement dans `SSIS_Lab`, relié en `Success` au Data Flow.
3. Crée deux variables au niveau **Package** (ou à une portée englobant le Data Flow) : `User::NbLignesAvant` = `0`, **Int64** et `User::NbGroupesApres` = `0`, **Int64**.
4. Le package doit initialiser ces variables à `0` au début de chaque exécution. Dans ce labo, définis leur valeur initiale à zéro dans l'éditeur ; si tu mets le flux dans une boucle, remets-les à zéro avant chaque itération.

## 3. Construire le flux (15 min)

```text
[OLE DB Source : TauxRapproches 8] → [Row Count : NbLignesAvant] → [Sort par Statut, Ligne]
       → [Aggregate : Group by Statut, Count(Ligne)] → [Row Count : NbGroupesApres]
       → [OLE DB Destination : SyntheseStatut]
```

Source SQL (mode SQL command, sans `GO` ni `USE`) :

```sql
SELECT Ligne,Statut,TauxSource,TauxControle
FROM dbo.TauxRapproches;
```

1. **Row Count 1** → sélectionne `User::NbLignesAvant`. Ne t'attends pas à voir 8 tant que le flux n'a pas terminé.
2. **Sort** → `Statut` ascending, order 1 ; `Ligne` ascending, order 2 ; laisse **Remove rows with duplicate sort values** désactivé : deux lignes d'un même statut sont **deux lignes réelles**.
3. **Aggregate** → `Statut` : `Group by` et alias `Statut` ; `Ligne` : `Count` et alias `NbLignes`. `Ligne` est `NOT NULL` dans `TauxRapproches` ; `COUNT(Ligne)` et `COUNT(*)` ont donc la même valeur ici.
4. **Row Count 2** → `User::NbGroupesApres`.
5. **OLE DB Destination** `dbo.SyntheseStatut` → mappe `Statut`, `NbLignes` ; table SQL conçue avec `BIGINT` pour le compteur. Vérifie dans l'éditeur les métadonnées du compteur et la compatibilité avec `BIGINT` (ajoute Data Conversion si le pilote le demande).

**Ne confonds pas** `Row Count` et `Aggregate Count` : le premier est un **indicateur d'exécution**, le second produit **une ligne de résultat par groupe**.

## 4. Contrôler sans « croire » la couleur verte (10 min)

Après la fin du Data Flow, ouvre l'onglet Variables/Locals du débogueur et consigne les compteurs : **8 avant, 3 après**. Dans SSMS :

```sql
SELECT Statut,NbLignes FROM dbo.SyntheseStatut ORDER BY Statut;
SELECT COUNT(*) FROM dbo.TauxRapproches;
SELECT SUM(NbLignes) FROM dbo.SyntheseStatut;
```

| Statut | NbLignes |
|---|---:|
| `APPARIE` | 6 |
| `CONTROLE_SEUL` | 1 |
| `SOURCE_SEULE` | 1 |
| **Total** | **8** |

Pour tester le calcul SQL équivalent : `SELECT Statut, COUNT(*) FROM dbo.TauxRapproches GROUP BY Statut;`. Compare **les mêmes ensembles** ; un `COUNT` de la table synthèse donne **3**, pas **8**.

## 5. Trois erreurs fréquentes et comment les voir

**Cas A — compteur utilisé trop tôt :** une expression située dans le même Data Flow lit encore la valeur de variable précédente ; déplace le contrôle **après** la tâche Data Flow dans Control Flow. La documentation Microsoft rappelle que la valeur est écrite seulement après le passage de la dernière ligne.

**Cas B — colonnes perdues après Aggregate :** `TauxSource`, `Ligne`, etc. ne passent pas automatiquement dans la sortie ; Aggregate crée un nouvel ensemble avec seulement `Statut` et `NbLignes`. Pour voir les détails, conserve `dbo.TauxRapproches`, ne cherche pas à les faire sortir de la synthèse.

**Cas C — faux 8 lignes en sortie d'Aggregate :** les entrées sont bien 8, mais les **groupes** sont 3. Si tu obtiens 8 groupes, la clé de regroupement est probablement `Ligne` au lieu de `Statut`.

## 6. Variante guidée et consolidation (10 min)

Si tu importes `controle_taux_11_variante.csv`, le chapitre 11 doit donner **7 APPARIE, 0 SOURCE_SEULE, 1 CONTROLE_SEUL**, soit 8 lignes et **2 groupes non vides**. Après CH12 : `NbLignesAvant=8`, `NbGroupesApres=2`. Cela illustre que **le nombre de lignes peut rester stable pendant que le nombre de groupes change**.

**Revenir ensuite au CSV de base**, purger/rejouer 11 et 12, puis lancer `04_audit_strict_10_12.sql`. C'est l'état de référence pour [[Projet 02 - Pipeline de nettoyage]].

## 7. Ateliers de fin de partie

[[Atelier 12-01 - Préparer les compteurs]] · [[Atelier 12-02 - Trier sans supprimer]] · [[Atelier 12-03 - Grouper les statuts]] · [[Atelier 12-04 - Vérifier les variables]] · [[Atelier 12-05 - Comparer les agrégations SQL]] · [[Atelier 12-06 - Valider la partie II]].

**Porte de sortie :** tu peux démontrer `8 entrées → 3 groupes → somme 8`, avec une preuve reproductible. Tu sais aussi distinguer le résultat après la variante.

[[Chapitre 11 - Fusionner et rapprocher plusieurs sources|← Précédent]] · [[Chapitre 10 - Enrichir les données avec Lookup|Sommaire]]
