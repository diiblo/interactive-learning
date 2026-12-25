---
title: "Atelier 07-02 - Créer les tables typées"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-07]
---

# Atelier 07-02 - Créer les tables typées

**Durée indicative :** 15 min · **Chapitre :** [[Chapitre 07 - Comprendre les types de données SSIS]].

## Mission

Préparer une destination sûre sans toucher aux tables des chapitres précédents.

## Travail demandé

Exécute `00_creer_tables_07_09.sql` sur l’instance de formation. À l’aide de SSMS, vérifie les colonnes `TauxConvertis` et `RejetsTechniques` et montre que le script ne supprime ni `TauxChangeBruts` ni `AdventureWorksDW2025`.

## Livrable / preuve

Une requête de métadonnées (`sp_help` ou `sys.columns`) et une capture des tables créées.

<details>
<summary>Indice — à ouvrir seulement après un essai</summary>

Le script s’arrête si `SSIS_Lab` n’existe pas : crée-la via le lot précédent, pas avec des scripts d’exploitation.

</details>

## Critères d'acceptation

- [ ] Les colonnes numériques de `TauxConvertis` sont `DECIMAL(12,4)` et les deux colonnes d’erreur sont entières.
- [ ] J'ai gardé une preuve de la configuration et du résultat obtenu **sur mon instance**.
- [ ] Je sais expliquer ce qui se passe si la donnée est absente, invalide ou si le package est relancé.

**Vérifier après l'essai :** [[Corrigé 07-02 - Créer les tables typées]] · [[Chapitre 07 - Comprendre les types de données SSIS|Retour au cours]]
