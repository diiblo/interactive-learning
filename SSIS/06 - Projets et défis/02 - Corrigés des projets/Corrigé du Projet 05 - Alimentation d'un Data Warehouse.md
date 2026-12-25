---
title: "Corrigé du Projet 05 - Alimentation d'un Data Warehouse"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-30]
---


# Corrigé du Projet 05 — Alimentation d'un Data Warehouse

**Consulte uniquement après avoir construit une première version.** Ce corrigé est un **plan de référence** : il n'atteste aucune exécution SSIS sur ton poste et ne contient pas de package prêt à tourner.

## 1. Architecture cible

- Orchestrateur `ORCH_Projet05.dtsx` : vérifie paramètres et connexion, appelle Collecte/Qualification, puis Dimensions, puis Faits, puis Contrôle Final. Tous les liens du chemin nominal conditionnés par **Success**.
- Collecte : un GUID métier initialisé au début de la tentative, Foreach sur trois CSV autorisés, contrôles d'en-tête et conversion, staging `(GUID,FichierSource)`, archive sans écrasement, publication SQL transactionnelle par fichier.
- Dimensions : déduplique les codes **au niveau métier**, met à jour les trois dimensions DW26, puis applique Type 2 sur EUR sans créer une seconde version à chaque relance.
- Faits : transforme les clés naturelles en clés de substitution et relie devise à la **version valable à `DateTaux`** ; publication atomique et vérifications SQL obligatoires.

## 2. Scripts et ordre de référence

| Étape | Script de l'ancien lot | Utilité |
|---|---|---|
| Préparer publication source | `02_25_creer_stage.sql` et `03_25_procedure_publication.sql` | Staging et transaction ciblée |
| Créer étoile | `05_26_creer_etoile.sql` | Tables DW26 |
| Charger dimensions | `06_26_solution_dimensions.sql` | Références 6 / 8 / 3 |
| Charger facts DW26 (optionnel) | `07_26_solution_chargement.sql` | Solution SQL de référence pour l'étoile |
| Créer dimension historisée | `10_27_creer_historique.sql` | SCD Type 2 et faits DW27 |
| Initialiser | `11_27_initialiser_dim.sql` | Versions initiales |
| Modifier EUR | `EXEC dbo.usp_DW27_AppliquerType2 N'EUR',N'Euro - libellé actualisé','2026-10-06';` | Nouvelle version (après création de procédure `12_27_...`) |
| Publier faits historiques | `13_27_solution_faits_historises.sql` | Relie aux versions selon la date |
| Créer vue finale | `06_30_vue_analyse.sql` | Axes et faits compréhensibles |
| Lire et valider | `07_30_analyses_lecture.sql`, `08_30_recette_lecture.sql` | Reporting et contrôles |

L'ordre exact des objets peut dépendre de l'état existant de ton laboratoire. **Ne relance pas aveuglément un script DDL si tu ignores sa portée** ; examine le contenu avant exécution.

## 3. Résultats métier calculables sur le jeu canonique

- **Source et faits :** A = 7, B = 8, C = 6 ⇒ **21** lignes.
- **Dimensions :** 6 devises, 8 dates, 3 canaux.
- **Type 2 :** 6 versions initiales + 1 nouvelle EUR ⇒ **7**. Une seule version EUR courante.
- **EUR et temporalité :** 4 observations de la version avant le 06/10/2026 et 2 observations à partir du 06/10/2026. Les données de change sont fictives et servent au test d'historisation.
- **Integrité :** zéro clé orpheline et zéro duplicat sur `(FichierSource,Ligne)` ; 21 faits doivent pointer chacun vers exactement une version.

La condition du rapprochement temporel est :

```sql
... JOIN dbo.DW27_DimDeviseHist h
    ON h.CodeDeviseNet = t.CodeDeviseNet
   AND t.DateTaux >= h.ValidFrom
   AND (h.ValidTo IS NULL OR t.DateTaux < h.ValidTo)
```

Une jointure sur `CodeDeviseNet` **seul** serait fausse une fois EUR historisé.

## 4. Réussite et échec

- **Nominal :** 21 faits, 7 versions, journal correspondant à 3 fichiers publiés, archives non destructives, vue SQL lisible et exécution SSIS réussie.
- **Relance nominale :** toujours 21 faits, même 7 versions, nouveau GUID métier mais pas de nouveau fait ; numéro SSISDB d'exécution différent si le catalogue est utilisé.
- **B vide :** aucun `SUCCES` pour B, car compteur attendu positif ; le staging ne doit pas être publié.
- **C invalide :** sortie d'erreur de conversion, blocage de publication de C ; les versions fiables préexistantes restent consultables.
- **Conflit d'archive :** ne pas écraser, enregistrer la cause et interrompre le chemin nominal.
- **LAB/RECETTE :** même package, paramètres mappés à des environnements différents, tests réalisés sous compte adapté.

**Nuance :** si tu choisis une publication par fichier, une tentative multi-fichiers peut laisser certains fichiers validés alors qu'un autre échoue ; ce comportement doit être assumé et couvert par la relance. Un succès **global** ne doit être prononcé qu'après les contrôles finaux. Si l'exigence est tout-ou-rien sur les trois fichiers, concevoir une publication **du lot complet** en transaction, distincte de la procédure pédagogique par fichier.

## 5. Ce que la revue doit refuser

- Capture montrant 21 lignes en SQL **sans** preuve de l'origine et du package exécuté.
- Scripts de benchmark ayant écrasé `DW27_FactTaux`.
- Secret apparaissant dans fichier ou capture.
- `TRUNCATE` non transactionnel avant publication, puis perte des données sur erreur.
- Nouveau libellé EUR lié à toutes les observations historiques.
- Résultat "Conforme" attribué à un test non exécuté.

**Validation :** complète la [[Matrice_recette_30]] (fichier de modèle) et conserve les preuves d'exécution obtenues par toi.

[[Projet 05 - Alimentation d'un Data Warehouse|Retour au projet]] · [[Chapitre 28 - Optimiser les performances SSIS]].
