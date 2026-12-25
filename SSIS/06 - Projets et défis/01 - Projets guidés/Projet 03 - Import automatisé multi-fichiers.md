---
title: "Projet 03 - Import automatisé multi-fichiers"
formation: SSIS
suivi_parcours: ssis-v3
type: projet
tags: [ssis, projet, chapitre-19]
---

# Projet 03 — Import automatisé multi-fichiers

**Position dans le programme :** après [[Chapitre 19 - Exécuter des opérations avancées]], avant [[Chapitre 20 - Surveiller les événements et les erreurs]]. **Durée indicative :** 3 à 5 h. 

## Besoin professionnel

Le service finance dépose chaque matin plusieurs CSV de devises. Il veut un package SSIS **unique**, capable d'importer successivement tous les fichiers prévus d’un dossier, de vérifier les données, d'en conserver une copie et de produire un **bilan d'importation**. Cet exercice reprend les mécanismes des chapitres **14 à 19**, pas les événements et le déploiement à venir.

## Données et périmètre

Tu disposes des CSV fictifs `taux_lot_A.csv` (**7** lignes), `taux_lot_B.csv` (**8**) et `taux_lot_C.csv` (**6**), soit **21 lignes**. Le dépôt est placé sous `C:\SSIS-Lab\19-21\Entree`. **Archive** est un autre dossier, sans suppression des originaux.

**Tables :** `dbo.TauxProjet03` pour les données, `dbo.JournalProjet03` pour un bilan par exécution et fichier. Préparer avec `07 - Ressources/19-21 - Automatisation et déploiement/SQL/00_preparer_19_21.sql`. Aucun paquet `.dtsx` fini n'est fourni : sa conception est l'objet du projet.

## Cahier des charges

1. Le traitement porte uniquement sur `taux_lot_*.csv`, sans parcourir les sous-répertoires et en ignorant le dossier d'archive.
2. Chaque lancement possède un `ExecutionId` **unique** ; le même ID apparaît pour ses trois fichiers.
3. Avant de charger un fichier, vérifier chemin, existence, extension et taille de fichier non nulle.
4. Remettre le compteur à zéro puis purger **uniquement les anciennes lignes du fichier courant**.
5. Charger les colonnes en types SQL appropriés (`INT`, `DATE`, `DECIMAL(12,4)`, `NVARCHAR`).
6. Vérifier en SQL que le nombre de lignes chargées est **positif** et égal à `User::NbChargees`.
7. Copier le CSV dans un dossier d'archive **après** vérification, sans écrasement divergent ; ne pas supprimer l'original.
8. Écrire un journal `SUCCES` **après copie et vérification** avec ID, chemin et nombre de lignes.
9. Permettre une relance : **21 lignes** dans la table et **nouveaux journaux**, sans doublon de clé `(FichierSource,Ligne)`.
10. Si une étape échoue, ne pas créer de faux `SUCCES`. Signaler et diagnostiquer l’échec ; la stratégie de reprise avancée viendra ensuite.

## Architecture attendue (à réaliser, pas à copier sous forme de programme déjà fini)

```text
SCR_InitialiserExecution (1 seule fois)
  └─ Foreach Loop (A,B,C)
      SCR_ControleFichier
        → SQL_PurgerFichier
        → ResetNbChargees
        → DFT_ImporterCSV (CSV → typage → Row Count → OLE DB)
        → SQL_VerifierNombre
        → SCR_CopierArchive
        → SQL_JournalSucces
```

Toutes les liaisons du chemin principal sont de type **Success**. Le détail de chaque tâche se trouve dans le [[Chapitre 19 - Exécuter des opérations avancées]] et les fichiers `07 - Ressources/01-03 - Environnement et fondamentaux/SQL` et `07 - Ressources/19-21 - Automatisation et déploiement/CSharp`.

## Tests obligatoires

| Scénario | Attendu |
|---|---|
| Premier lancement sur A+B+C | 21 lignes dans `TauxProjet03` ; 3 archives ; 3 journaux `SUCCES` sous 1 ID |
| Deuxième lancement identique | Toujours 21 lignes ; nouvel ID ; anciennes entrées de journal conservées |
| CSV avec uniquement l’en-tête | Échec du contrôle `NbChargees>0`, pas de faux succès ; en dehors du dossier canonique |
| CSV contenant `X` dans `Ligne` | Erreur de conversion avec `Fail component` dans le test isolé ; pas de `SUCCES` |
| Archive existante mais différente | Échec de la copie sans écrasement de l’archive et sans journal final `SUCCES` |

## Livrables à conserver

- Le package `.dtsx` **créé sur ta machine** (non inclus dans ce ZIP).
- La capture du Control Flow et celle du mappage du Data Flow.
- Une capture ou export du résultat de `02_controles_projet03.sql` après deux lancements.
- Une copie du répertoire `Archive` montrant les trois fichiers.
- Une note d’incident pour au moins un test négatif.

## Barème d'auto-évaluation (20 points)

| Critère | Points |
|---|---:|
| Itération fiable sur exactement 3 fichiers | 4 |
| Typage et insertion corrects (7+8+6) | 4 |
| Purge ciblée et relance idempotente pour la cible | 4 |
| Archivage sûr sans écrasement | 4 |
| Bilan et gestion honnête des échecs | 4 |

**À consulter seulement après travail :** [[Corrigé du Projet 03 - Import automatisé multi-fichiers]].
