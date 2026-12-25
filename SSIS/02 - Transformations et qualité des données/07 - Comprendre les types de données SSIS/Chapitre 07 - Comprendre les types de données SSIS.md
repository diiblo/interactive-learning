---
title: "Chapitre 07 - Comprendre les types de données SSIS"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-07]
---

# Chapitre 07 — Comprendre les types de données SSIS

> **Situation :** tu sais transférer un CSV dans une table texte. Maintenant, le service financier veut de **vraies dates** et des **nombres calculables**. Deux lignes du fournisseur sont incorrectes : elles ne doivent ni bloquer tout le chargement, ni être perdues.

## Objectif observable

Créer `CH07_ConvertirTypes.dtsx`. Convertir les types d'un fichier CSV de 12 lignes avec **Data Conversion** ; charger **10 lignes typées** dans `dbo.TauxConvertis`, rediriger **2 erreurs techniques** dans `dbo.RejetsTechniques`, puis prouver la conservation des 12 lignes.

**Prérequis :** [[Chapitre 06 - Exécuter et déboguer un package]] ; SQL Server `SSIS_Lab` préparé. Ce chapitre commence **la partie II (chapitres 07 à 13)** du programme, consacrée à la transformation des données.

## 1. Observer le problème avant d'utiliser SSIS

Ouvre `07 - Ressources/07-09 - Qualité et conversions/CSV/taux_change_07_09.csv` dans un éditeur texte : 6 colonnes (`Ligne, CodeDevise, DateTaux, TauxMoyen, TauxCloture, Canal`), **12 lignes de données**, point décimal et dates ISO `AAAA-MM-JJ`.

| Ligne | Valeur problématique | Comportement attendu |
|---|---|---|
| 10 | `TauxMoyen = N/A` | impossible à convertir en nombre : rejet technique |
| 11 | `DateTaux = 2026-15-01` | date impossible : rejet technique |
| 6 | `CodeDevise` vide | techniquement convertible, mais qualité métier à traiter en 08/09 |
| 7 | `TauxMoyen = -1.0000` | **nombre valide** techniquement, mais valeur métier interdite |
| 12 | `Canal = TEST` | texte valide, canal métier non autorisé |

Cette séparation est fondamentale : **erreur technique ≠ erreur métier**. Le moteur peut lire `-1.0000` comme un nombre, même si notre règle exige un taux positif.

## 2. Lire le langage des types SSIS

Un fichier texte ne transporte pas le type SQL de chaque colonne. SSIS représente les types dans son pipeline :

| SSIS | Ce que c'est | Destination SQL habituelle |
|---|---|---|
| `DT_STR` | chaîne non Unicode avec page de codes | `VARCHAR` |
| `DT_WSTR` | chaîne Unicode | `NVARCHAR` |
| `DT_I4` | entier signé 32 bits | `INT` |
| `DT_NUMERIC` | décimal à précision et échelle définies | `DECIMAL(p,s)` |
| `DT_DBDATE` | date sans composante horaire | `DATE` |
| `DT_DBTIMESTAMP` | date et heure | `DATETIME` / `DATETIME2` selon mapping |

**Précision / échelle :** `DECIMAL(12,4)` autorise 12 chiffres au total, dont 4 après le séparateur. `1.0750` garde donc quatre décimales. Pour des taux, ne pas passer par `FLOAT` sans raison.

**Unicode :** `DT_STR` exige une page de codes ; `DT_WSTR` supporte les caractères Unicode. Ne pas cocher « Unicode » dans la connexion Flat File pour notre **CSV UTF-8/ASCII** : cette option vise le fichier UTF-16. Le fichier fourni n'utilise que l'ASCII.

## 3. Préparer les tables et le package (10 min)

1. Exécute `07 - Ressources/07-09 - Qualité et conversions/SQL/00_creer_tables_07_09.sql` dans **SSMS, instance de laboratoire**. Vérifie l'existence de `dbo.TauxConvertis` et `dbo.RejetsTechniques` dans `SSIS_Lab`.
2. Copie le CSV **hors du ZIP**, par exemple dans `C:\SSIS-Lab\taux_change_07_09.csv`.
3. Crée le package `CH07_ConvertirTypes.dtsx` dans le projet SSIS des chapitres précédents.
4. Dans **Control Flow**, ajoute `SQL_Preparer07` (Execute SQL Task) puis `DFT_Convertir07` (Data Flow Task), liés par une flèche **Success**.
5. `SQL_Preparer07` : connexion `SSIS_Lab` et **uniquement** le bloc CH07 de `07 - Ressources/07-09 - Qualité et conversions/SQL/01_nettoyage_avant_chargement.sql`. Vérifie la commande avant de l'exécuter : ce `TRUNCATE` efface les tables du **lot en cours**.

## 4. Construire le pipeline (20 min)

Dans le **Data Flow** :

```text
[Flat File Source] --> [Data Conversion] --sortie normale--> [OLE DB : TauxConvertis]
                              |
                              +--sortie rouge (erreurs)--> [OLE DB : RejetsTechniques]
```

1. Configure `Flat File Connection Manager` : format **Delimited**, première ligne en-tête, virgules, code page `65001` si sélectionnable, et vérifie **6 colonnes**. Dans **Advanced**, définis **toutes les colonnes en `DT_STR`**, longueurs suffisantes (`Ligne` 10, `CodeDevise` 20, `DateTaux` 30, `TauxMoyen`/`TauxCloture` 30, `Canal` 30). Si les colonnes ressortent déjà typées, rétablis temporairement le texte pour voir le travail de conversion.
2. Pose **Data Conversion** et sélectionne : `Ligne` → `DT_I4` (`LigneI4`) ; `DateTaux` → `DT_DBDATE` (`DateSQL`) ; `TauxMoyen` → `DT_NUMERIC` précision `12`, échelle `4` (`MoyenNum`) ; `TauxCloture` → même type (`ClotureNum`). **Ne remplace pas les colonnes d'origine** : la transformation crée des colonnes supplémentaires.
3. Dans **Configure Error Output** de Data Conversion, règle **Error** et **Truncation** sur **Redirect row** pour les colonnes converties. La sortie rouge doit partir de Data Conversion ; une flèche rouge de Control Flow signifie tout autre chose.
4. Sortie normale : OLE DB Destination sur `dbo.TauxConvertis`. Mappe `LigneI4` vers `Ligne`, `DateSQL` vers `DateTaux`, `MoyenNum`/`ClotureNum` vers leurs champs et les champs textuels d'origine vers `CodeDevise` et `Canal`.
5. Sortie d'erreur : OLE DB Destination sur `dbo.RejetsTechniques`. Mappe les **6 colonnes source d'origine** vers les champs `...Source`, et `ErrorCode`/`ErrorColumn` vers leurs champs entiers. Les quatre colonnes converties peuvent être absentes ou partiellement renseignées sur ce chemin : ne les utilise pas dans le rejet technique.

## 5. Exécuter et diagnostiquer (10 min)

Lance le package. Puis exécute `07 - Ressources/07-09 - Qualité et conversions/SQL/02_verifications_07_09.sql` et observe :

- `TauxConvertis` : **10 lignes** ; `RejetsTechniques` : **2 lignes**.
- Les lignes techniques rejetées sont les **10** et **11**. Elles doivent conserver leurs valeurs **source**, même si la conversion échoue.
- La somme `10 + 2 = 12` correspond aux données du CSV **sans son en-tête**.
- Les lignes **6**, **7** et **12** font encore partie des 10 converties : le contrôle métier viendra au chapitre 09.

> **Point de vigilance :** les métadonnées de type et la conversion de dates peuvent dépendre des paramètres de locale et de la version de l'éditeur. Le fichier utilise volontairement `YYYY-MM-DD` et `.` décimal. Si une ligne valide échoue, ne modifie pas le nombre attendu : vérifie types, paramètres régionaux et message d'erreur. Une ligne redirigée peut aussi provenir d'une troncature, pas seulement d'une « mauvaise » valeur.

## 6. Ne pas confondre

**Data Conversion** transforme la représentation technique. **Derived Column** (chapitre 08) calcule ou normalise une valeur. **Conditional Split** (chapitre 09) oriente les lignes selon les règles. On ne force pas une donnée invalide dans `dbo.TauxConvertis` en déclarant tout comme texte ; on conserve son origine dans une table de rejet vérifiable.

## 7. Exercices

[[Atelier 07-01 - Reconnaître les types]] · [[Atelier 07-02 - Créer les tables typées]] · [[Atelier 07-03 - Lire les métadonnées du CSV]] · [[Atelier 07-04 - Convertir les quatre champs]] · [[Atelier 07-05 - Conserver les rejets techniques]] · [[Atelier 07-06 - Prouver les volumes]]

**Validation :** 10 lignes typées, 2 rejets sourcés, aucun doublon après relance contrôlée, et explication orale de `DT_STR`/`DT_WSTR`/`DT_NUMERIC`.

[[Chapitre 08 - Derived Column, expressions et NULL|Suivant →]] · [[Chapitre 07 - Comprendre les types de données SSIS|Sommaire]]
