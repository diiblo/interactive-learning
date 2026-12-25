---
title: "Défi 22-24 - Configurer, planifier, contrôler"
formation: SSIS
suivi_parcours: ssis-v3
type: defi
tags: [ssis, defi]
---


# Défi 22–24 — Configurer, planifier, contrôler

**Durée :** 2–3 h après les trois chapitres · **Prérequis :** [[Chapitre 22 - Configurer les environnements SSISDB]], [[Chapitre 23 - Planifier les packages avec SQL Server Agent]], [[Chapitre 24 - Exploiter et surveiller les exécutions]].

## Cahier des charges (sans corrigé prématuré)

Un responsable de traitement souhaite répéter le Projet 03 chaque matin, en conservant la séparation des paramètres et une preuve de qualité. Ne développe pas un nouveau package : réutilise ton `.ispac` de labo déployé.

1. Construis les environnements `LAB_22_24` et `RECETTE_22_24` avec deux variables chemin chacun et deux références relatives.
2. Démontre que le package sélectionne les **bons chemins** lors d'une exécution manuelle LAB, puis RECETTE, sans Build ni Deploy entre les deux. Note les `execution_id` SSISDB.
3. Prépare un job Agent `LAB_SSIS_ChargementDevises_23` pointant vers le package et l'environnement LAB. Le job et son calendrier quotidien à 07 h restent **désactivés**.
4. Avec accord du responsable du laboratoire, lance une fois l'étape du job en test, puis inspecte Job History et SSISDB.
5. Confronte ces deux états aux **21 lignes attendues** dans `TauxProjet03` (A=7, B=8, C=6) et aux trois journaux `SUCCES` du dernier cycle. Ne confonds pas identifiant métier, identifiant Agent et exécution catalogue.
6. Analyse **un incident fictif** du fichier `incident_fictif_24.csv` ou un **incident contrôlé** sur une copie isolée du package ; ne détruis aucune donnée canonique.
7. Rédige une fiche d'exploitation avec le modèle fourni et une décision argumentée : *autoriser l'activation future du planning* ou *laisser désactivé, car...*.

## Livrables

- 2 captures des environnements et références (sans secrets) ;
- la configuration du job **désactivé** et son horaire ;
- tableau des exécutions (IDs distincts, statuts, heures), captures de journaux et vérification métier ;
- fiche d'incident, relance et décision finale.

## Critères (20 points)

| Critère | Points |
|---|---:|
| Environnements correctement référencés et paramètres résolus | 4 |
| Job et horaire sûrs / désactivés par défaut | 4 |
| Identité et accès de l'exécuteur contrôlés | 4 |
| Triple preuve Agent, SSISDB, données métier | 4 |
| Fiche d'exploitation et décision de reprise justifiées | 4 |

**Critère éliminatoire :** aucune action sur une base de production et aucune exposition de secret. Si SQL Agent/SSISDB ne sont pas disponibles, remets un **dossier de conception** et marque les tests d'exécution comme **non réalisés** ; ne valide pas artificiellement les 20 points.

[[Tableau de bord|Suivi]] · [[Chapitre 22 - Configurer les environnements SSISDB|Index]]
