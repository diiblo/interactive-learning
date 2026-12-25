---
title: "Chapitre 15 - Paramétrer les projets et les packages"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-15]
---

# Chapitre 15 — Paramétrer les projets et les packages

> **Situation professionnelle.** Le package fonctionne mais les noms de fichiers changent. Au lieu de dupliquer le `.dtsx` pour chaque CSV, tu vas réutiliser **un seul package** avec des **paramètres de projet et de package**.

## Résultat à produire

Créer `CH15_ImportParametre.dtsx` et l'exécuter deux fois avec le **même dessin de flux** :

- lot `CH15_BASE`, `taux_valides_13_15.csv` → **7 lignes** ;
- lot `CH15_VARIANTE`, `taux_valides_13_15_variante.csv` → **8 lignes** (ligne 13 ajoutée).

Ces CSV sont fictifs et contiennent **déjà** les lignes valides de CH09 pour isoler la compétence « paramétrer » ; tu n'as pas à refaire tout le nettoyage.

## 1. Paramètres et portées (10 min)

| Paramètre | Portée | Type | Valeur de conception |
|---|---|---|---|
| `DossierEntree` | **Projet** (`Project.params`) | String | `C:\SSIS-Lab` |
| `NomFichier` | **Package** (onglet `Parameters`) | String | `taux_valides_13_15.csv` |
| `LotId` | **Package** | String | `CH15_BASE` |

Le paramètre **projet** est disponible dans plusieurs packages ; un paramètre **package** sert à une exécution donnée. En **Project Deployment Model**, les valeurs peuvent être surchargées lors de l'exécution, puis liées à des environnements dans SSISDB (déploiement étudié plus tard). Ne confonds pas `@[$Project::...]` ou `@[$Package::...]` avec une variable `@[User::...]`.

## 2. Paramétrer la source CSV (15 min)

1. Copie les deux CSV dans `C:\SSIS-Lab\` (aucune barre finale dans `DossierEntree`).
2. Dans `Project.params`, crée `DossierEntree` de type `String`.
3. Dans `CH15_ImportParametre.dtsx` → onglet **Parameters**, crée `NomFichier` et `LotId`.
4. Crée un **Flat File Connection Manager** pointant provisoirement vers le CSV de base, `Format=Delimited`, `Column names in the first data row`, séparateur virgule, encodage UTF-8 (65001 si l'option est exposée). Définis d'abord les types **texte** des 6 colonnes brutes : on fera la conversion dans le flux.
5. Dans les **Properties** du Connection Manager (pas celles du Data Flow), ouvre `Expressions` → propriété `ConnectionString` et mets :

```text
@[$Project::DossierEntree] + "\\" + @[$Package::NomFichier]
```

6. Teste l'évaluation du chemin. Une erreur de validation due à un fichier absent ne se corrige **pas** en désactivant aveuglément toute validation ; vérifie d'abord la valeur évaluée, les autorisations et la présence du fichier.

> La séquence de caractères `"\\"` est une **chaîne littérale SSIS** représentant une barre oblique inverse dans le chemin. L'expression est écrite dans l'éditeur d'expressions **SSIS**, pas comme une expression C# ou SQL.

## 3. Flux réutilisable et typage (20 min)

```text
Control Flow : [Execute SQL Task - purge du LotId] --Success--> [Data Flow - Import paramétré]

Data Flow : [Flat File Source] → [Data Conversion] → [Derived Column - LotId]
                                          → [Row Count] → [OLE DB Destination]
```

Le CSV contient `Ligne`, `CodeDeviseNet`, `DateTaux`, `TauxMoyen`, `TauxCloture`, `CanalNet`. Depuis Data Conversion :

| Texte brut | Convertir en | Destination SQL |
|---|---|---|
| `Ligne` | `DT_I4` | `INT` |
| `DateTaux` | `DT_DBDATE` | `DATE` |
| `TauxMoyen`, `TauxCloture` | `DT_NUMERIC`, précision 12, échelle 4 | `DECIMAL(12,4)` |
| codes et canal | texte Unicode `DT_WSTR` compatible | `NVARCHAR` |

Si l'éditeur en amont produit des `DT_STR`, ajoute les conversions Unicode nécessaires. Configure **Redirect row** en cas d'erreur/troncature, branche la sortie vers un fichier de diagnostic *séparé* (aucun rejet attendu dans les deux CSV de base). Ne cache pas un fichier incorrect par `Ignore failure`.

Dans **Derived Column** crée `LotId` = `@[$Package::LotId]`. Ensuite **Row Count** vers `User::NbLignesChargees` (Int32, portée package, valeur initiale 0). Destination `dbo.TauxChargementParam` : mapper le lot et les six colonnes, ne pas mapper `DateChargement`.

## 4. Remise à zéro ciblée et exécutions (10 min)

Dans l'Execute SQL Task initial (OLE DB, paramètre 0=`$Package::LotId`, Input, `VARCHAR`) :

```sql
DECLARE @LotId NVARCHAR(50) = ?;
DELETE FROM dbo.TauxChargementParam WHERE LotId=@LotId;
```

En mode **Debug** dans Visual Studio, renseigne les valeurs d'exécution des paramètres avant chaque lancement (l'interface varie selon SSDT). Lance base, puis variante, **sans modifier le dessin du package**, ni effacer `CH15_BASE`. Les deux lots doivent coexister.

## 5. Vérifier sans interpréter les flèches vertes (10 min)

```sql
USE SSIS_Lab;
SELECT LotId,COUNT(*) AS Nb,COUNT(DISTINCT Ligne) AS Distinctes
FROM dbo.TauxChargementParam
GROUP BY LotId ORDER BY LotId;
SELECT Ligne,CodeDeviseNet,CanalNet FROM dbo.TauxChargementParam
WHERE LotId=N'CH15_VARIANTE' ORDER BY Ligne;
```

Attendu `CH15_BASE=7`, `CH15_VARIANTE=8`. La ligne **13** n'apparaît que dans le second lot. Modifier uniquement `NomFichier` sans modifier `LotId` ferait écraser le premier lot à la relance : les deux paramètres ont des responsabilités différentes.

## 6. Dépannage

- Chemin vide / inexistant : vérifier `Project.params`, propriété `ConnectionString`, séparateur et permissions.
- `DTS_E_CANNOTACQUIRECONNECTIONFROMCONNECTIONMANAGER` : relever la valeur évaluée et le contexte utilisateur, pas juste le message résumé.
- Échec de conversion : conserver la ligne via sortie rouge, vérifier point décimal et format de date.
- Doublons à relance : confirmer le `LotId` effectif **et** l'exécution de la tâche SQL initiale.
- Projet ouvert hors contexte : ouvrir **la solution/projet** pour que les paramètres de projet soient chargés.

## 7. Étape suivante

Au chapitre 16, tu apprendras à piloter les tâches avec des **contraintes de précédence**. Les boucles `Foreach` du chapitre 17 puis les conteneurs du chapitre 18 permettront de traiter **tous** les fichiers ; le **Projet 03** consolidera l'automatisation après le chapitre 19.

## Ateliers

[[Atelier 15-01 - Choisir les bonnes portées]] · [[Atelier 15-02 - Créer Project.params]] · [[Atelier 15-03 - Paramétrer la connexion CSV]] · [[Atelier 15-04 - Importer et typer le fichier de base]] · [[Atelier 15-05 - Exécuter la variante sans dupliquer]] · [[Atelier 15-06 - Diagnostiquer un mauvais paramètre]]

[[Chapitre 14 - Utiliser les variables SSIS|← Précédent]] · [[Chapitre 13 - Gérer les données rejetées|Index]]
