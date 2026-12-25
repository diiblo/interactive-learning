---
title: "Chapitre 17 - Parcourir plusieurs fichiers avec Foreach"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-17]
---

# Chapitre 17 — Parcourir plusieurs fichiers avec Foreach

**Partie III — Automatisation et orchestration** · **Temps :** 2 h + six ateliers · **Prérequis :** [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence]].

## Situation professionnelle

Le répertoire de dépôt reçoit trois CSV. Répéter manuellement le même package pour A, B et C n'est pas une solution maintenable. SSIS dispose du **Foreach Loop Container**, dont l'énumérateur `Foreach File Enumerator` parcourt des fichiers selon un motif.

**Objectif :** construire `CH17_BoucleFichiers.dtsx` qui charge **7 + 8 + 6 = 21 lignes**, dans la même table, avec la provenance de chaque fichier. Une seconde exécution ne doit pas créer de doublons.

## 1. Ce que fait — et ne fait pas — Foreach

`Foreach` répète les **tâches du Control Flow** placées dans le conteneur. Il ne remplace pas les composants de transformation du Data Flow. À chaque tour :

```text
Enumerateur : Entree\\taux_lot_*.csv
     ↓
User::FichierCourant = chemin complet du fichier suivant
     ↓
Remise à zéro → Purge ciblée → Import → Audit de ce fichier
```

Les fichiers présents dans `07 - Ressources/16-18 - Orchestration et conteneurs/CSV/Entree/` sont `taux_lot_A.csv` (7), `taux_lot_B.csv` (8) et `taux_lot_C.csv` (6). Garde **les fichiers vides et invalides** dans `07 - Ressources/16-18 - Orchestration et conteneurs/CSV/Tests/` hors du dossier énuméré.

## 2. Préparer la copie des fichiers

- Copier **uniquement les trois fichiers** du sous-dossier `Entree` vers `C:\SSIS-Lab\16-18\Entree\`.
- Vérifier que les fichiers partagent en-tête, encodage, séparateur et formats.
- Vérifier dans SSMS la table `dbo.TauxBatch_16_18` et son identité `(FichierSource,Ligne)`.
- Si tu veux comparer tes résultats à zéro, exécute la purge **ciblée et facultative**, explicitement commentée, dans `02_purges_ciblees_16_18.sql` après inspection des chemins ; n'utilise pas `TRUNCATE` ici.

## 3. Configurer le conteneur et ses variables (25 min)

Dans le package, définis deux variables à **portée package** :

| Variable | Type | Usage |
|---|---|---|
| `User::FichierCourant` | String | Chemin complet récupéré à chaque tour |
| `User::NbChargees` | Int32 | Nombre de lignes traversant Row Count pour le tour courant |

1. Glisse **Foreach Loop Container** sur le Control Flow.
2. Ouvre `Collection` → `Enumerator = Foreach File Enumerator`.
3. `Folder` = `C:\SSIS-Lab\16-18\Entree` ; `Files` = `taux_lot_*.csv` ; **pas de sous-dossiers**.
4. Dans `Retrieve file name`, sélectionne `Fully qualified` (le nom complet, avec le chemin).
5. Dans `Variable Mappings`, associe **index 0** à `User::FichierCourant`.
6. Au **design time**, le Flat File Connection Manager doit posséder des métadonnées valides à partir du fichier A. Puis assigne `ConnectionString` = `@[User::FichierCourant]` dans `Properties > Expressions`.

Ne crée pas une source Flat File différente par CSV. Ne règle pas `Files=*.csv` tant que d'autres CSV de diagnostic traînent dans le même dossier.

## 4. Mettre les tâches **dans la boucle** (30 min)

```text
FOREACH File : Entree\taux_lot_*.csv
   └─ Expression Task : ResetNb → SQL : PurgerFichier → Data Flow : Importer
                                                        ├─ succès + >0 → SQL : JournalSucces
                                                        └─ Failure → SQL : JournalEchec
```

Place la tâche `ResetNb` **à l'intérieur** de Foreach avec :

```text
@[User::NbChargees] = 0
```

La tâche de purge fait :

```sql
DELETE FROM dbo.TauxBatch_16_18 WHERE FichierSource = ?;
```

Avec le fournisseur **OLE DB**, associe `0` à `User::FichierCourant` de type chaîne Unicode. **Attention :** la commande SQL à coller dans la tâche n'inclut ni `GO` ni `USE`, et la connexion pointe déjà vers `SSIS_Lab`.

Réutilise le Data Flow du chapitre 16 : Source dynamique → conversions explicites → `Derived Column` pour **stocker le chemin** en `FichierSource` → `Row Count` → OLE DB Destination. La table SQL a une clé primaire `(FichierSource,Ligne)` qui empêche les doublons par fichier.

Après succès, exécute un `INSERT` dans le journal avec `Etape = CH17`, `Etat = SUCCES` et la variable `NbChargees`. Pour l'échec, utilise `Etape = CH17`, `Etat = ECHEC`. Le chapitre 18 apprendra à regrouper proprement ces tâches.

## 5. Exécuter et prouver (20 min)

**Première exécution attendue :** 3 fichiers trouvés, 21 lignes en cible, trois journaux de succès `CH17`, chaque fichier étant présent dans la colonne `FichierSource`.

**Deuxième exécution attendue :** **21**, et non 42. La purge doit viser uniquement le chemin du fichier traité ; elle s'exécute pour chaque tour avant l'import.

Dans SSMS :

```sql
USE SSIS_Lab;
SELECT RIGHT(FichierSource, CHARINDEX(N'\',REVERSE(FichierSource))-1) AS Fichier,
       COUNT(*) AS Nb
FROM dbo.TauxBatch_16_18
GROUP BY FichierSource ORDER BY FichierSource;
```

Le `RIGHT/CHARINDEX` suppose ici un chemin Windows contenant un antislash, comme celui renvoyé par `Fully qualified` ; si ce n'est pas le cas, utilise directement `FichierSource`.

**Important :** l'énumérateur ne garantit pas une séquence alphabétique déterministe sur laquelle fonder la logique métier. Les états des fichiers déjà chargés ne doivent pas dépendre d'un ordre A → B → C.

## 6. Causes d'échec fréquentes

- Un CSV lu trois fois : le chemin du Connection Manager est resté figé sur A.
- La boucle ne tourne qu'une fois : `Variable Mappings` est incorrect ou une seule source correspond au filtre.
- Le compteur affiche 7, 15, 21 au lieu de 7, 8, 6 : reset hors de la boucle.
- Rechargements à 42 lignes : SQL de purge absent/mal paramétré.
- Échec avant le tour : valider les métadonnées sur A et vérifier `DelayValidation` au niveau des tâches/connexions dynamiques lorsque nécessaire.
- Changement du contenu du dossier pendant l'exécution : Foreach travaille sur un répertoire pouvant évoluer ; en production, prévoir des règles de dépôt/archivage (chapitre 19).

## 7. Mini-vérification

1. Où placer la tâche qui remet `NbChargees` à zéro ? **Dans Foreach.**
2. Pourquoi `Fully qualified` ? Pour lire le fichier sans reconstituer manuellement son chemin, et tracer sa provenance.
3. Pourquoi la clé `(FichierSource,Ligne)` ? Parce que `Ligne=1` peut exister dans plusieurs CSV distincts.

**Ateliers :** [[Atelier 17-01 - Préparer le dossier Foreach]] · [[Atelier 17-02 - Mapper le fichier courant]] · [[Atelier 17-03 - Relier le chemin au Data Flow]] · [[Atelier 17-04 - Remettre le compteur à zéro]] · [[Atelier 17-05 - Vérifier les vingt et une lignes]] · [[Atelier 17-06 - Prouver une relance idempotente]].

[[Chapitre 16 - Piloter les traitements avec les contraintes de précédence|← Précédent]] · [[Chapitre 18 - Organiser les traitements avec des conteneurs|Suivant →]] · [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence|Index]]
