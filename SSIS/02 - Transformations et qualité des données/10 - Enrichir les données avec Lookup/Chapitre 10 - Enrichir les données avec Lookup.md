---
title: "Chapitre 10 - Enrichir les données avec Lookup"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-10]
---

# Chapitre 10 — Enrichir les données avec Lookup

> **Situation réelle :** après les chapitres 07 à 09, 7 lignes de taux sont exploitables. L'entreprise veut connaître le libellé et la famille de chaque devise. Les valeurs viennent d'une **table de référence** ; on ne les écrit pas en dur dans Derived Column.

## Compétence à démontrer

Construire `CH10_LookupDevises.dtsx` et retrouver **6 lignes enrichies**, **1 devise inconnue (JPY, ligne 8)**, **aucune perte**. Conserver les lignes non reconnues au lieu de bloquer tout le flux.

## 1. Une table de référence, pourquoi ?

`dbo.RefDevise` est une petite table stable. Dans le jeu initial elle contient EUR, USD, CHF, GBP, CAD, et **pas JPY**. `Lookup` recherche une correspondance exacte entre la colonne de flux `CodeDeviseNet` et `RefDevise.CodeDevise`, puis ajoute `FamilleDevise` et `LibelleDevise` quand la référence existe.

| Exemple | Entrée | Recherche | Sortie |
|---|---|---|---|
| Ligne 1 | EUR | EUR existe | Europe, Euro |
| Ligne 3 | CHF | CHF existe | Europe, Franc suisse |
| Ligne 8 | JPY | JPY absent | sortie « No Match » |

**Attention :** absence de correspondance ≠ erreur de conversion et ≠ rejet métier. Ici JPY est un code valide du fichier ; le référentiel de formation est simplement incomplet.

## 2. Préparer les données, sans toucher à la base AdventureWorks (10 min)

1. Vérifie la présence des 7 lignes de CH09 : `SELECT COUNT(*) FROM dbo.TauxValidesWeb;` (3) et `...TauxValidesAutres` (4), dans `SSIS_Lab`.
2. Exécute `07 - Ressources/10-12 - Rapprochements et agrégations/SQL/00_tables_10_12.sql`, **une fois**. Tu peux inspecter les objets dans SSMS.
3. Exécute `07 - Ressources/10-12 - Rapprochements et agrégations/SQL/01_reference_devises.sql` (il réinitialise volontairement la table `RefDevise` du labo). Vérifie **5 codes** et l'absence de JPY.
4. Avant chaque nouveau test, vide **seulement** `dbo.TauxAvecReference` et `dbo.TauxSansReference` ; requêtes commentées dans `02_remise_a_zero_par_chapitre.sql`. Le chapitre 09 n'est pas purgé.

Si CH09 n'a pas été exécuté sur ta machine, commence par son package `CH09_TrierLignes.dtsx` et le **CSV de base à 12 lignes**, puis reviens ici. Les tables vides ne sont pas des données à « inventer ».

## 3. Dessiner le flux et configurer Lookup (15 min)

```text
Control Flow : [Execute SQL Task - Vider résultats CH10] --Success--> [Data Flow Task - CH10]

Data Flow   : [OLE DB Source - 7 valides] --> [Lookup - RefDevise] --Match--> [OLE DB - TauxAvecReference]
                                                     |
                                                     +--No Match--> [OLE DB - TauxSansReference]
```

**OLE DB Source** → Data access mode `SQL command` (reprends le bloc CH10 de `06_source_commune_exemples.sql`, **sans** `USE` ni `GO`) :

```sql
SELECT Ligne,CodeDeviseNet,DateTaux,TauxMoyen,TauxCloture,CanalNet
FROM dbo.TauxValidesWeb
UNION ALL
SELECT Ligne,CodeDeviseNet,DateTaux,TauxMoyen,TauxCloture,CanalNet
FROM dbo.TauxValidesAutres;
```

Dans **Lookup Transformation Editor** :

1. `General` → cache **Full cache** et connexion **OLE DB** à `SSIS_Lab`.
2. **Specify how to handle rows with no matching entries** → **Redirect rows to no match output**.
3. `Connection` → utiliser la table `dbo.RefDevise` ; vérifier la requête de référence.
4. `Columns` → relier `CodeDeviseNet` à `CodeDevise` (types Unicode compatibles). Cocher seulement `FamilleDevise` et `LibelleDevise` pour les ajouter au flux.
5. Branche `Lookup Match Output` sur `dbo.TauxAvecReference` ; mappe les **6 colonnes d'origine et les 2 colonnes ajoutées**.
6. Branche `Lookup No Match Output` sur `dbo.TauxSansReference` ; mappe **seulement les 6 colonnes d'origine**. N'essaye pas d'insérer un libellé absent dans une colonne obligatoire.

> **Note pratique :** le cache complet utilise des correspondances sensibles à la casse et à certains espaces. La normalisation faite en CH08 est donc nécessaire. Les colonnes de la jointure doivent avoir des types réellement compatibles ; un nom similaire ne suffit pas.

## 4. Comprendre les variantes de cache et les limites (10 min)

| Cache | Principe | Usage pédagogique |
|---|---|---|
| Full | Charge la référence en mémoire avant la recherche | conseillé ici pour 5 lignes |
| Partial | Charge à mesure les valeurs recherchées | utile si la référence est importante et certains codes répétés |
| None | Recherche auprès de la source sans conserver de cache | utile pour expliquer le coût des accès répétés |

Un `Lookup` à plusieurs correspondances ne fabrique pas une ligne pour chaque référence : **impose une clé unique** dans `RefDevise`. Notre clé primaire sur `CodeDevise` garantit cette unicité. Ne le confonds pas avec un **Merge Join**, qui assemble deux flux triés (chapitre 11).

## 5. Tests à effectuer et erreurs à reconnaître (10 min)

Exécute le package puis `03_controles_10_12.sql` (regarde le bloc CH10). Résultat attendu :

| Destination | Compte | Lignes |
|---|---:|---|
| TauxAvecReference | 6 | 1,2,3,4,5,9 |
| TauxSansReference | 1 | 8 (JPY) |
| **Total** | **7** | **7 distinctes** |

Cas d'échec : `Lookup` arrête le flux si la gestion `No Match` est restée en erreur ; une destination refuse les champs ajoutés si leurs métadonnées sont incohérentes ; les 6 lignes sont dupliquées à une relance si le pré-nettoyage n'est pas fait (**clé primaire** = garde-fou, pas solution de rechargement).

**Expérience guidée (sur une copie du package)** : ajoute JPY dans `RefDevise` avec `05_cas_variante_et_reparation.sql`, vide CH10 puis relance → **7 Match / 0 No Match**. Supprime ensuite la référence JPY, vide/rejoue CH10, reviens à **6 / 1**. Documente le résultat, ne modifie pas les chiffres attendus du cours.

## 6. Mise en pratique

Fais dans l'ordre les ateliers [[Atelier 10-01 - Vérifier le référentiel]], [[Atelier 10-02 - Lire les sept lignes]], [[Atelier 10-03 - Configurer le Lookup]], [[Atelier 10-04 - Conserver les non-correspondances]], [[Atelier 10-05 - Tester le cache et la casse]] et [[Atelier 10-06 - Auditer et rejouer CH10]].

**Porte de sortie :** tu peux expliquer pourquoi la ligne 8 manque dans le référentiel sans être une mauvaise ligne CSV ; le décompte 6 + 1 = 7 est prouvé en SQL.

[[Chapitre 10 - Enrichir les données avec Lookup|Sommaire]] · [[Chapitre 11 - Fusionner et rapprocher plusieurs sources|Suivant →]]
