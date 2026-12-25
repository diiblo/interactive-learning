---
title: "Projet 05 - Alimentation d'un Data Warehouse"
formation: SSIS
suivi_parcours: ssis-v3
type: projet
tags: [ssis, projet, chapitre-30]
---


# Projet 05 — Alimentation d'un Data Warehouse

**Position :** après [[Chapitre 30 - Concevoir une solution ETL complète]]. **Durée indicative :** 8–12 heures en plusieurs séances. **Projet final de la formation SSIS (30 chapitres / 5 parties).**

## Besoin professionnel

Un service de gestion souhaite intégrer chaque jour des observations de taux de change depuis trois fichiers CSV, produire une base décisionnelle consultable et pouvoir relancer le traitement après incident. Le responsable d'exploitation exige des preuves : aucun fichier perdu, pas de doublon introduit par une relance, pas d'incohérence temporelle des devises, et aucune donnée sensible divulguée.

**Mission :** réaliser toi-même une solution `Projet05_DW_ProductionSimulee` contenant les packages SSIS. Ce ZIP **ne fournit pas de `.dtsx` ou `.ispac` prêt à exécuter** : leur construction fait partie de l'évaluation. Le mot « production » dans le nom signifie **simulation de conditions professionnelles, toujours dans `SSIS_Lab`**.

## Entrées et périmètre

- `07 - Ressources/28-30 - Performance et projet final/CSV/Entree/taux_lot_A.csv` (7), `taux_lot_B.csv` (8), `taux_lot_C.csv` (6), total **21 événements au grain `(FichierSource,Ligne)`**.
- Scénarios négatifs dans `07 - Ressources/28-30 - Performance et projet final/CSV/Tests/`, à exécuter uniquement dans un clone et non dans l'entrée canonique.
- Sources et journalisation : `TauxProjet03`, `JournalProjet03`, `StageTaux25` (Projet 04).
- Data Warehouse : `DW26_DimDevise`, `DW26_DimDate`, `DW26_DimCanal`, `DW27_DimDeviseHist`, `DW27_FactTaux`.
- SQL uniquement sur `SSIS_Lab`. Lecture optionnelle, jamais d'écriture, sur `AdventureWorksDW2025`.
- Environnement Windows avec SSIS/SSDT ; SSISDB et Agent uniquement si instance et autorisations disponibles.

## Cahier des charges (obligatoire)

1. **Paramètres et sécurité.** Définir chemins Entrée, Archive, serveur, seuil de rejets, environnement. Conserver les secrets dans des mécanismes protégés. Aucune donnée sensible en clair dans le dépôt, le code ou les logs partagés.
2. **Qualification des fichiers.** Parcourir A/B/C avec Foreach, vérifier nom, dossier, en-tête, 6 colonnes, types et dates, journaliser tout rejet technique.
3. **Traçabilité et reprise.** GUID métier pour la tentative, compteur par fichier, zone de transit isolée, contrôle des volumes, copie d'archive non destructive, publication transactionnelle sans doublons.
4. **Chargement en étoile.** Charger les dimensions **avant** les faits. Conserver 6 devises, 8 dates, 3 canaux sur le jeu de référence.
5. **Historisation SCD Type 2.** À titre pédagogique, changer le libellé EUR **avec date d'effet au 06/10/2026**. Garder deux versions de EUR et une seule version courante. Les faits sont reliés par intervalle de validité de la date d'observation.
6. **Faits atomiques.** Charger 21 faits, pas de clé orpheline, pas de doublon de grain, pas de correspondance de dimension ambiguë.
7. **Exploitation.** Consigner exécution SSISDB si disponible, logs d'erreur filtrés, requête métier et procédure de reprise. Proposer une planification Agent **uniquement en environnement de laboratoire autorisé**.
8. **Performance.** Mesurer au moins 3 essais sur `benchmark_21000.csv` dans `DW28_BenchLignes`, séparé du DW. Justifier le choix des options sans annoncer un gain universel.
9. **Sécurité.** Dossier d’entrée approuvé, tests de chemin refusé, droits minimaux documentés ; absence de secret dans les preuves.
10. **Documentation.** Architecture, contrat, matrice de recette, diagramme de dépendances, rapport final GO/NO GO.

## Architecture attendue

```text
Projet05_DW_ProductionSimulee
├── ORCH_Projet05.dtsx
│   ├── PKG_CollecterEtQualifier.dtsx
│   │   └── Foreach CSV → conversions → contrôles → transit → archive → publication SQL
│   ├── PKG_AlimenterDimensions.dtsx
│   │   └── devises, dates, canaux + dimension Type 2
│   ├── PKG_AlimenterFaits.dtsx
│   │   └── Lookup des dimensions → jointure temporelle EUR → publication atomique
│   └── SQL_ControleFinal + bilan seulement si toutes les tâches Success
└── CH28_Benchmark.dtsx (LAB uniquement, indépendant du processus nominal)
```

Le chemin d'échec arrête les tâches dépendantes ; l'événement `OnError` conserve le diagnostic. **Ne confonds pas** l'`execution_id` SSISDB et le GUID métier de journalisation. **Ne suppose pas** qu'une archive et une transaction SQL forment un commit unique.

## Ordre de réalisation conseillé

1. Vérifier et créer les objets du laboratoire avec les scripts des chapitres 25–27.
2. Tester le traitement source A, puis A/B/C, et ne valider que sur 21 lignes au bon grain.
3. Mettre à jour les dimensions, exécuter l'évolution Type 2 de EUR, puis produire les faits.
4. Créer les packages enfants, puis l'orchestrateur avec contraintes Success.
5. Ajouter paramètres, sécurisation des chemins et journalisation d'erreur.
6. Implémenter les vues métier et les contrôles SQL `06_30_...` à `08_30_...`.
7. Exécuter la **relance**, puis les scénarios négatifs dans des répertoires de test distincts ; comparer la photographie fiable avant/après.
8. Remplir la matrice T1–T10 et le journal de benchmark avec des **observations réelles**.

## Tests d'acceptation (T1–T10)

| Test | Scénario | Résultat attendu |
|---|---|---|
| T1 | Chargement A/B/C | 7 + 8 + 6 = **21** faits et 3 fichiers comptabilisés |
| T2 | Chargement des dimensions | 6 devises, 8 dates, 3 canaux |
| T3 | Historisation EUR | 7 lignes en `DW27_DimDeviseHist` dont 2 EUR, une seule courante |
| T4 | Jointure temporelle des faits | **4** faits EUR anciens, **2** nouveaux ; aucun fait hors validité |
| T5 | Relance à l'identique | 21 faits et 7 versions, nouveau GUID d'exécution métier |
| T6 | B à en-tête seul (clone isolé) | Échec contrôlé, cible fiable inchangée |
| T7 | C avec taux non convertible (clone isolé) | Rejet technique ; pas de faux succès |
| T8 | Copie vers archive existante de contenu divergent | Refus de remplacement, trace explicite |
| T9 | Passage LAB/RECETTE | Paramètres effectifs distincts sans redéploiement, si SSISDB disponible |
| T10 | Sécurité + exploitation | Accès minimal, aucun secret dans logs partagés, bilan + mesures du benchmark |

Les tests T9–T10 peuvent être **bloqués faute de droits ou d'instance** : le justifier explicitement, ne pas cocher conforme.

## Preuves à rendre

- Projet SSDT contenant les `.dtsx` construits, diagrammes Control Flow/Data Flow, mapping des paramètres et sorties d'erreur.
- Copies non éditées des compteurs et traces SQL, captures du rapport SSISDB quand accessible.
- Résultats en lecture seule `08_30_recette_lecture.sql` et `07_30_analyses_lecture.sql`.
- Archives non destructives, GUID métier et journal de publication de la relance.
- `Journal_benchmark_28.md`, `Fiche_securite_29.md`, `Contrat_donnees_30.md` et `Matrice_recette_30.md` remplis après exécution.
- Synthèse GO/NO GO : risques résiduels et conditions de passage en exploitation.

## Barème sur 20

| Bloc | Points |
|---|---:|
| Extraction, qualification, refus des erreurs | 4 |
| Dimensions, faits, historique temporel | 5 |
| Reprise / idempotence / transactions | 4 |
| Paramètres, permissions et absence de secrets | 3 |
| Mesures, documentation, preuves de recette | 4 |

**Livrable validé seulement après exécution réelle et preuves.** Ne confonds jamais un corrigé SQL de référence avec un projet SSIS terminé.

**À consulter après une vraie tentative :** [[Corrigé du Projet 05 - Alimentation d'un Data Warehouse]].
