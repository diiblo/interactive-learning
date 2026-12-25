---
title: "Chapitre 28 - Optimiser les performances SSIS"
formation: SSIS
suivi_parcours: ssis-v3
type: cours
tags: [ssis, cours, chapitre-28]
---


# Chapitre 28 — Optimiser les performances SSIS

**Partie V — Data Warehouse et pratiques avancées** · **Durée indicative :** 3 h + 6 ateliers · **Prérequis :** [[Chapitre 26 - Alimenter un entrepôt décisionnel]] et [[Chapitre 27 - Gérer l’évolution des dimensions]].

## Situation professionnelle

Ton mini-Data Warehouse contient **21 faits**, avec 6 devises, 8 dates et 3 canaux. Ces données sont idéales pour vérifier la justesse du pipeline, **mais insuffisantes pour mesurer une performance significative**. L'équipe souhaite préparer des imports plus volumineux sans sacrifier la qualité, la reprise ou la lisibilité.

**Livrable :** un package `CH28_Benchmark.dtsx`, trois mesures de performance répétables, une note de décision et un contrôle prouvant que les **21 faits métier d'origine** n'ont pas été altérés.

## 1. Séparer performance et exactitude (20 min)

Un pipeline rapide qui double des lignes, saute des rejets ou charge une mauvaise devise n'est pas performant au sens métier. La comparaison doit reposer sur **les mêmes entrées, une même machine, les mêmes droits et la même destination remise dans son état initial**.

Mesures minimales :

| Indicateur | Ce qu'il démontre | Limite |
|---|---|---|
| Durée totale (s) | Temps observé de bout en bout | Dépend de la machine, du cache, des autres charges |
| Débit (lignes/s) | `nombre de lignes / durée` | Ne garantit pas la qualité |
| Nb lignes lues, insérées et rejetées | Conservation et routage | Nécessite les compteurs / logs |
| Température mémoire, warnings SSIS, spools | Pression sur les buffers | Ne suffit pas à identifier seul la cause |

Ne fabrique pas de mesures. Le modèle `07 - Ressources/28-30 - Performance et projet final/Modeles/Journal_benchmark_28.md` est **à compléter après exécution**.

## 2. Construire un jeu de charge synthétique séparé (20 min)

`07 - Ressources/28-30 - Performance et projet final/CSV/Tests/benchmark_21000.csv` contient **21 000** lignes fabriquées en recopiant les 21 observations **1000 fois** avec une colonne `LotSynth` de 1 à 1000 et une colonne `FichierSource`. Il sert **uniquement au laboratoire de performance** : les copies synthétiques ne sont pas 21 000 observations réelles.

Avant de toucher au pipeline, exécute `00_28_diagnostic_lecture.sql` puis, dans `SSIS_Lab` seulement, `01_28_preparer_benchmark.sql`. Le schéma `DW28_` isole les expériences des tables `DW26_` et `DW27_`. Configure un Flat File Connection Manager : UTF-8, virgule, en-tête, et types de colonnes explicites. Les colonnes DateTaux et taux peuvent être converties dans le Data Flow à partir des chaînes fournies ; **redirige les conversions invalides**.

**Chaîne minimale :** Flat File Source → Data Conversion → Row Count → OLE DB Destination (`dbo.DW28_BenchLignes`). Charge une table vide au début de **chaque essai** avec `02_28_reset_benchmark.sql`. Pour un premier essai, règle OLE DB Destination sur Fast Load et garde les options par défaut. Recommence trois fois avant de comparer.

## 3. Élaguer les colonnes et les opérations superflues (20 min)

Le moteur transporte des lignes dans des buffers. Supprimer une colonne non utilisée réduit le volume de données transporté ; supprimer des opérations inutiles peut éviter du travail. En production, une suppression ne doit jamais détruire les champs nécessaires au diagnostic et au grain métier. La sélection SQL côté source doit être ciblée : éviter `SELECT *` quand seules six colonnes sont utiles.

Dans un **second clone** du pipeline, ne conserve dans les transformations que `LotSynth`, `FichierSource`, `Ligne`, `CodeDeviseNet`, `DateTaux`, `TauxMoyen`, `TauxCloture`, `CanalNet` nécessaires au test. Dans l'éditeur avancé, supprime les sorties inutilisées. Compare les logs avec la version initiale. Conclus uniquement si les mesures répétées sont cohérentes ; un écart de quelques millisecondes peut être du bruit.

## 4. Lookup : Full Cache, Partial Cache, No Cache (25 min)

Un Lookup qui résout les clés `DeviseKey` peut mettre son référentiel en cache, selon sa configuration. **Full Cache** : le référentiel est chargé en mémoire pour les recherches ; **Partial Cache** : des recherches mises en cache progressivement ; **No Cache** : pas de cache de recherches. Le choix dépend de la taille du référentiel, du nombre de lignes, de la mémoire et de la source.

Teste sur la petite dimension `DW26_DimDevise` : donne à chacune des variantes une destination **vide** et un identifiant d'essai différent. Le laboratoire de 6 devises favorise naturellement un cache complet ; ce n'est pas une conclusion valable pour toutes les tailles de référentiel. Vérifie toujours **0 non-match** pour le jeu fourni et **21 000 lignes** dans la table de benchmark, pas dans la table de faits.

## 5. OLE DB Destination et chargements groupés (25 min)

- **Fast Load** réalise des insertions groupées. `Rows per batch` et `Maximum insert commit size` ont des implications sur transactions, journaux et reprise. Ne règle pas un nombre au hasard.
- Un `OLE DB Command` ligne par ligne est utile pour des cas ciblés mais peut introduire une latence majeure sur un traitement volumineux. Pour des masses de lignes, envisage d'abord staging puis opération SQL ensembliste.
- `DefaultBufferSize`, `DefaultBufferMaxRows` et `AutoAdjustBufferSize` dépendent de la version et des paramètres du pipeline : mesure avant de modifier. Augmenter la mémoire tampon n'est **pas** toujours bénéfique ; attention aux spools et à la pression mémoire.
- Les opérations bloquantes (notamment tri/agrégation globale) peuvent différer les sorties jusqu'à disposer d'assez de lignes. Quand c'est possible, filtre plus tôt ou exploite une source indexée/triée prouvée.

**Important :** n'effectue pas de tests de performance sur une base de production. Chaque essai SQL est réversible et n'affecte que `DW28_`.

## 6. Exploiter les observations et choisir (20 min)

1. Exécute les contrôles de `03_28_controles_lecture.sql` : **21 000** lignes avec 1000 copies de 21 observations, aucune entrée perdue, pas de doublon sur `(LotSynth,FichierSource,Ligne)`.
2. Inscris chaque durée **réelle** dans le journal. Si l'instance autorise l'enregistrement des mesures, utilise `04_28_procedure_mesure.sql` ; la procédure accepte seulement des valeurs positives observées, jamais des mesures inventées.
3. Calcule débit et variation (%) ; compare trois exécutions par variante, prends la médiane plutôt qu'une seule valeur.
4. Conserve une capture du Data Flow et un historique SSISDB si disponible. Si un réglage gagne un peu de temps mais dégrade le routage des erreurs, rejette-le.
5. Contrôle à nouveau la cible du chapitre 27 : le nombre de faits métier doit rester **21**.

## 7. Diagnostiquer les erreurs courantes

| Symptôme | Hypothèse à vérifier | Preuve attendue |
|---|---|---|
| Temps total instable | Cache chaud, antivirus, charge serveur | Série répétée et contexte d'exécution |
| Lookup très lent | Mode cache / requête référentiel / index | Trace Lookup et plan côté SQL |
| Destinations lentes | Index, journal transactions, Fast Load | Temps des phases, compteurs, verrous |
| Buffers en attente | Composant bloquant ou trop de données | Journaux détaillés et consommation mémoire |
| Amélioration apparente | Lignes rejetées ou sautées | Égalité entrées = chargées + rejetées |

**Ateliers :** [[Atelier 28-01 - Mesurer une référence]] · [[Atelier 28-02 - Réduire les colonnes transférées]] · [[Atelier 28-03 - Comparer les modes du Lookup]] · [[Atelier 28-04 - Tester le chargement Fast Load]] · [[Atelier 28-05 - Observer les buffers et blocages]] · [[Atelier 28-06 - Justifier une optimisation mesurée]].

**Référence :** [Microsoft Learn — Fonctionnalités de performances des flux de données](https://learn.microsoft.com/fr-fr/sql/integration-services/data-flow/data-flow-performance-features?view=sql-server-ver17).

**Suite :** [[Chapitre 29 - Personnaliser et sécuriser les traitements]].
