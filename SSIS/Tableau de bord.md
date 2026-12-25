---
title: "SSIS — Tableau de bord unique"
type: suivi
parcours: ssis-lbd
suivi_parcours: ssis-v3
tags: [ssis, dashboard, progression]
---

# Tableau de bord — Formation SSIS

[[Accueil|Accueil]] · [[Programme|Programme]] · [[Guide du laboratoire|Laboratoire]]

> [!info] Un seul suivi pour toute la formation
> Coche chaque atelier **après l’avoir réellement réalisé et vérifié**. Les chapitres 01–03 comportent leurs six ateliers directement dans le cours. Les chapitres 04–30 ont des notes d’atelier et des corrigés séparés.

## Progression automatique (Dataview facultatif)

Les cases ci-dessous fonctionnent sans plugin. Pour les statistiques, installe **Dataview** et active les requêtes JavaScript.

```dataviewjs
const tasks = Array.from(dv.current().file.tasks ?? []);
const ateliers = tasks.filter(t => /#suivi-ssis-v3/.test(t.text ?? "") && /Atelier \d{2}[-.]\d{1,2}/.test(t.text ?? ""));
const done = ateliers.filter(t => t.completed).length;
dv.paragraph(`**${done} / 180 ateliers validés** — ${Math.round(done * 100 / 180)} %`);
dv.table(["Chapitre", "Ateliers validés"], Array.from({length: 30}, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  const within = ateliers.filter(t => new RegExp(`Atelier ${n}[-.]`).test(t.text ?? ""));
  return [`Chapitre ${n}`, `${within.filter(t => t.completed).length}/6`];
}));
```

## Ateliers par chapitre

### 01 - Fondamentaux et premiers packages

#### [[Chapitre 01 - Comprendre ETL et SSIS|Chapitre 01 — Comprendre ETL et SSIS]]

- [ ] Atelier 01.1 — Distinguer les logiciels ([[Chapitre 01 - Comprendre ETL et SSIS|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 01.2 — Séparer E, T et L ([[Chapitre 01 - Comprendre ETL et SSIS|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 01.3 — Lire un diagramme à deux niveaux ([[Chapitre 01 - Comprendre ETL et SSIS|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 01.4 — Reconnaître les artefacts ([[Chapitre 01 - Comprendre ETL et SSIS|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 01.5 — Définir les contrôles d’un import ([[Chapitre 01 - Comprendre ETL et SSIS|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 01.6 — Distinguer OLTP et DW ([[Chapitre 01 - Comprendre ETL et SSIS|ouvrir le chapitre]]) #suivi-ssis-v3

#### [[Chapitre 02 - Installer et préparer son environnement|Chapitre 02 — Installer et préparer son environnement]]

- [ ] Atelier 02.1 — Construire la liste des dépendances ([[Chapitre 02 - Installer et préparer son environnement|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 02.2 — Interpréter le diagnostic moteur ([[Chapitre 02 - Installer et préparer son environnement|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 02.3 — Choisir la bonne sauvegarde ([[Chapitre 02 - Installer et préparer son environnement|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 02.4 — Contrôler les tables sans les modifier ([[Chapitre 02 - Installer et préparer son environnement|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 02.5 — Résoudre un modèle de projet manquant ([[Chapitre 02 - Installer et préparer son environnement|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 02.6 — Diagnostiquer un fichier introuvable ([[Chapitre 02 - Installer et préparer son environnement|ouvrir le chapitre]]) #suivi-ssis-v3

#### [[Chapitre 03 - Créer et organiser son premier projet SSIS|Chapitre 03 — Créer et organiser son premier projet SSIS]]

- [ ] Atelier 03.1 — Choisir le bon modèle ([[Chapitre 03 - Créer et organiser son premier projet SSIS|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 03.2 — Créer un package unique et identifiable ([[Chapitre 03 - Créer et organiser son premier projet SSIS|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 03.3 — Identifier les onglets de conception ([[Chapitre 03 - Créer et organiser son premier projet SSIS|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 03.4 — Vérifier la compatibilité de la cible ([[Chapitre 03 - Créer et organiser son premier projet SSIS|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 03.5 — Tester une connexion sans écrire en base ([[Chapitre 03 - Créer et organiser son premier projet SSIS|ouvrir le chapitre]]) #suivi-ssis-v3
- [ ] Atelier 03.6 — Tester la persistance du projet ([[Chapitre 03 - Créer et organiser son premier projet SSIS|ouvrir le chapitre]]) #suivi-ssis-v3

#### [[Chapitre 04 - Importer ses premières données|Chapitre 04 — Importer ses premières données]]

- [ ] [[Atelier 04-01 - Diagnostiquer un CSV]] #suivi-ssis-v3
- [ ] [[Atelier 04-02 - Préparer la table]] #suivi-ssis-v3
- [ ] [[Atelier 04-03 - Construire l’import]] #suivi-ssis-v3
- [ ] [[Atelier 04-04 - Vérifier le mapping]] #suivi-ssis-v3
- [ ] [[Atelier 04-05 - Lire une table AdventureWorks]] #suivi-ssis-v3
- [ ] [[Atelier 04-06 - Tester une seconde exécution]] #suivi-ssis-v3

#### [[Chapitre 05 - Organiser les traitements|Chapitre 05 — Organiser les traitements]]

- [ ] [[Atelier 05-01 - Vider avant de charger]] #suivi-ssis-v3
- [ ] [[Atelier 05-02 - Ordonner les tâches]] #suivi-ssis-v3
- [ ] [[Atelier 05-03 - Contrôler le nombre de lignes]] #suivi-ssis-v3
- [ ] [[Atelier 05-04 - Observer la branche rouge]] #suivi-ssis-v3
- [ ] [[Atelier 05-05 - Journaliser le résultat]] #suivi-ssis-v3
- [ ] [[Atelier 05-06 - Regrouper un traitement]] #suivi-ssis-v3

#### [[Chapitre 06 - Exécuter et déboguer un package|Chapitre 06 — Exécuter et déboguer un package]]

- [ ] [[Atelier 06-01 - Lire une exécution]] #suivi-ssis-v3
- [ ] [[Atelier 06-02 - Afficher un Data Viewer]] #suivi-ssis-v3
- [ ] [[Atelier 06-03 - Utiliser un point d’arrêt]] #suivi-ssis-v3
- [ ] [[Atelier 06-04 - Diagnostiquer un fichier absent]] #suivi-ssis-v3
- [ ] [[Atelier 06-05 - Identifier une erreur de colonnes]] #suivi-ssis-v3
- [ ] [[Atelier 06-06 - Constituer le dossier de preuve]] #suivi-ssis-v3

### 02 - Transformations et qualité des données

#### [[Chapitre 07 - Comprendre les types de données SSIS|Chapitre 07 — Comprendre les types de données SSIS]]

- [ ] [[Atelier 07-01 - Reconnaître les types]] #suivi-ssis-v3
- [ ] [[Atelier 07-02 - Créer les tables typées]] #suivi-ssis-v3
- [ ] [[Atelier 07-03 - Lire les métadonnées du CSV]] #suivi-ssis-v3
- [ ] [[Atelier 07-04 - Convertir les quatre champs]] #suivi-ssis-v3
- [ ] [[Atelier 07-05 - Conserver les rejets techniques]] #suivi-ssis-v3
- [ ] [[Atelier 07-06 - Prouver les volumes]] #suivi-ssis-v3

#### [[Chapitre 08 - Derived Column, expressions et NULL|Chapitre 08 — Derived Column, expressions et NULL]]

- [ ] [[Atelier 08-01 - Nettoyer les codes de devise]] #suivi-ssis-v3
- [ ] [[Atelier 08-02 - Normaliser les canaux]] #suivi-ssis-v3
- [ ] [[Atelier 08-03 - Calculer les écarts]] #suivi-ssis-v3
- [ ] [[Atelier 08-04 - Distinguer NULL et chaîne vide]] #suivi-ssis-v3
- [ ] [[Atelier 08-05 - Construire le motif de rejet]] #suivi-ssis-v3
- [ ] [[Atelier 08-06 - Valider la table enrichie]] #suivi-ssis-v3

#### [[Chapitre 09 - Conditional Split et règles métier|Chapitre 09 — Conditional Split et règles métier]]

- [ ] [[Atelier 09-01 - Séparer les rejets métier]] #suivi-ssis-v3
- [ ] [[Atelier 09-02 - Tester la priorité des conditions]] #suivi-ssis-v3
- [ ] [[Atelier 09-03 - Router les taux WEB]] #suivi-ssis-v3
- [ ] [[Atelier 09-04 - Router les autres canaux]] #suivi-ssis-v3
- [ ] [[Atelier 09-05 - Ne perdre aucune ligne]] #suivi-ssis-v3
- [ ] [[Atelier 09-06 - Auditer le chargement et la variante]] #suivi-ssis-v3

#### [[Chapitre 10 - Enrichir les données avec Lookup|Chapitre 10 — Enrichir les données avec Lookup]]

- [ ] [[Atelier 10-01 - Vérifier le référentiel]] #suivi-ssis-v3
- [ ] [[Atelier 10-02 - Lire les sept lignes]] #suivi-ssis-v3
- [ ] [[Atelier 10-03 - Configurer le Lookup]] #suivi-ssis-v3
- [ ] [[Atelier 10-04 - Conserver les non-correspondances]] #suivi-ssis-v3
- [ ] [[Atelier 10-05 - Tester le cache et la casse]] #suivi-ssis-v3
- [ ] [[Atelier 10-06 - Auditer et rejouer CH10]] #suivi-ssis-v3

#### [[Chapitre 11 - Fusionner et rapprocher plusieurs sources|Chapitre 11 — Fusionner et rapprocher plusieurs sources]]

- [ ] [[Atelier 11-01 - Choisir le bon composant]] #suivi-ssis-v3
- [ ] [[Atelier 11-02 - Charger le contrôle CSV]] #suivi-ssis-v3
- [ ] [[Atelier 11-03 - Réunir les sorties Lookup]] #suivi-ssis-v3
- [ ] [[Atelier 11-04 - Trier et joindre]] #suivi-ssis-v3
- [ ] [[Atelier 11-05 - Diagnostiquer les écarts]] #suivi-ssis-v3
- [ ] [[Atelier 11-06 - Tester la variante du contrôle]] #suivi-ssis-v3

#### [[Chapitre 12 - Trier, agréger et compter|Chapitre 12 — Trier, agréger et compter]]

- [ ] [[Atelier 12-01 - Préparer les compteurs]] #suivi-ssis-v3
- [ ] [[Atelier 12-02 - Trier sans supprimer]] #suivi-ssis-v3
- [ ] [[Atelier 12-03 - Grouper les statuts]] #suivi-ssis-v3
- [ ] [[Atelier 12-04 - Vérifier les variables]] #suivi-ssis-v3
- [ ] [[Atelier 12-05 - Comparer les agrégations SQL]] #suivi-ssis-v3
- [ ] [[Atelier 12-06 - Valider la partie II]] #suivi-ssis-v3

#### [[Chapitre 13 - Gérer les données rejetées|Chapitre 13 — Gérer les données rejetées]]

- [ ] [[Atelier 13-01 - Reconstituer les volumes]] #suivi-ssis-v3
- [ ] [[Atelier 13-02 - Capturer Error Output]] #suivi-ssis-v3
- [ ] [[Atelier 13-03 - Garder les règles métier]] #suivi-ssis-v3
- [ ] [[Atelier 13-04 - Distinguer les absences Lookup]] #suivi-ssis-v3
- [ ] [[Atelier 13-05 - Centraliser sans perdre la cause]] #suivi-ssis-v3
- [ ] [[Atelier 13-06 - Contrôler les six rejets]] #suivi-ssis-v3

### 03 - Automatisation et orchestration

#### [[Chapitre 14 - Utiliser les variables SSIS|Chapitre 14 — Utiliser les variables SSIS]]

- [ ] [[Atelier 14-01 - Créer les variables du lot]] #suivi-ssis-v3
- [ ] [[Atelier 14-02 - Respecter la portée]] #suivi-ssis-v3
- [ ] [[Atelier 14-03 - Construire la source réutilisable]] #suivi-ssis-v3
- [ ] [[Atelier 14-04 - Compter avec Row Count]] #suivi-ssis-v3
- [ ] [[Atelier 14-05 - Écrire le bilan de chargement]] #suivi-ssis-v3
- [ ] [[Atelier 14-06 - Rejouer sans doublons]] #suivi-ssis-v3

#### [[Chapitre 15 - Paramétrer les projets et les packages|Chapitre 15 — Paramétrer les projets et les packages]]

- [ ] [[Atelier 15-01 - Choisir les bonnes portées]] #suivi-ssis-v3
- [ ] [[Atelier 15-02 - Créer Project.params]] #suivi-ssis-v3
- [ ] [[Atelier 15-03 - Paramétrer la connexion CSV]] #suivi-ssis-v3
- [ ] [[Atelier 15-04 - Importer et typer le fichier de base]] #suivi-ssis-v3
- [ ] [[Atelier 15-05 - Exécuter la variante sans dupliquer]] #suivi-ssis-v3
- [ ] [[Atelier 15-06 - Diagnostiquer un mauvais paramètre]] #suivi-ssis-v3

#### [[Chapitre 16 - Piloter les traitements avec les contraintes de précédence|Chapitre 16 — Piloter les traitements avec les contraintes de précédence]]

- [ ] [[Atelier 16-01 - Dessiner les trois issues]] #suivi-ssis-v3
- [ ] [[Atelier 16-02 - Initialiser le compteur]] #suivi-ssis-v3
- [ ] [[Atelier 16-03 - Charger et journaliser le succès]] #suivi-ssis-v3
- [ ] [[Atelier 16-04 - Traiter un fichier vide]] #suivi-ssis-v3
- [ ] [[Atelier 16-05 - Observer un échec réel]] #suivi-ssis-v3
- [ ] [[Atelier 16-06 - Auditer les contraintes]] #suivi-ssis-v3

#### [[Chapitre 17 - Parcourir plusieurs fichiers avec Foreach|Chapitre 17 — Parcourir plusieurs fichiers avec Foreach]]

- [ ] [[Atelier 17-01 - Préparer le dossier Foreach]] #suivi-ssis-v3
- [ ] [[Atelier 17-02 - Mapper le fichier courant]] #suivi-ssis-v3
- [ ] [[Atelier 17-03 - Relier le chemin au Data Flow]] #suivi-ssis-v3
- [ ] [[Atelier 17-04 - Remettre le compteur à zéro]] #suivi-ssis-v3
- [ ] [[Atelier 17-05 - Vérifier les vingt et une lignes]] #suivi-ssis-v3
- [ ] [[Atelier 17-06 - Prouver une relance idempotente]] #suivi-ssis-v3

#### [[Chapitre 18 - Organiser les traitements avec des conteneurs|Chapitre 18 — Organiser les traitements avec des conteneurs]]

- [ ] [[Atelier 18-01 - Dessiner l architecture des conteneurs]] #suivi-ssis-v3
- [ ] [[Atelier 18-02 - Regrouper la préparation et l import]] #suivi-ssis-v3
- [ ] [[Atelier 18-03 - Vérifier les portées]] #suivi-ssis-v3
- [ ] [[Atelier 18-04 - Valider chaque fichier dans SQL]] #suivi-ssis-v3
- [ ] [[Atelier 18-05 - Tester un échec sans le masquer]] #suivi-ssis-v3
- [ ] [[Atelier 18-06 - Rejouer le package structuré]] #suivi-ssis-v3

#### [[Chapitre 19 - Exécuter des opérations avancées|Chapitre 19 — Exécuter des opérations avancées]]

- [ ] [[Atelier 19-01 - Sécuriser les dossiers]] #suivi-ssis-v3
- [ ] [[Atelier 19-02 - Générer un ExecutionId]] #suivi-ssis-v3
- [ ] [[Atelier 19-03 - Valider le fichier avec Script Task]] #suivi-ssis-v3
- [ ] [[Atelier 19-04 - Contrôler la copie archive]] #suivi-ssis-v3
- [ ] [[Atelier 19-05 - Ordonner les tâches sans faux succès]] #suivi-ssis-v3
- [ ] [[Atelier 19-06 - Rejouer et auditer le chargement]] #suivi-ssis-v3

### 04 - Fiabilité, déploiement et exploitation

#### [[Chapitre 20 - Surveiller les événements et les erreurs|Chapitre 20 — Surveiller les événements et les erreurs]]

- [ ] [[Atelier 20-01 - Reconnaître les trois niveaux d erreur]] #suivi-ssis-v3
- [ ] [[Atelier 20-02 - Créer le handler OnError ciblé]] #suivi-ssis-v3
- [ ] [[Atelier 20-03 - Mapper les variables système]] #suivi-ssis-v3
- [ ] [[Atelier 20-04 - Provoquer une vraie erreur]] #suivi-ssis-v3
- [ ] [[Atelier 20-05 - Vérifier les propagations]] #suivi-ssis-v3
- [ ] [[Atelier 20-06 - Rédiger un diagnostic exploitable]] #suivi-ssis-v3

#### [[Chapitre 21 - Déployer un projet dans SSISDB|Chapitre 21 — Déployer un projet dans SSISDB]]

- [ ] [[Atelier 21-01 - Vérifier la cible de déploiement]] #suivi-ssis-v3
- [ ] [[Atelier 21-02 - Préparer les paramètres serveur]] #suivi-ssis-v3
- [ ] [[Atelier 21-03 - Compiler le projet ispac]] #suivi-ssis-v3
- [ ] [[Atelier 21-04 - Déployer sans exécuter]] #suivi-ssis-v3
- [ ] [[Atelier 21-05 - Valider et lancer dans SSISDB]] #suivi-ssis-v3
- [ ] [[Atelier 21-06 - Lire les rapports et décider]] #suivi-ssis-v3

#### [[Chapitre 22 - Configurer les environnements SSISDB|Chapitre 22 — Configurer les environnements SSISDB]]

- [ ] [[Atelier 22-01 - Auditer les paramètres déployés]] #suivi-ssis-v3
- [ ] [[Atelier 22-02 - Séparer LAB et RECETTE]] #suivi-ssis-v3
- [ ] [[Atelier 22-03 - Créer les variables SSISDB]] #suivi-ssis-v3
- [ ] [[Atelier 22-04 - Référencer et mapper un environnement]] #suivi-ssis-v3
- [ ] [[Atelier 22-05 - Comparer deux exécutions configurées]] #suivi-ssis-v3
- [ ] [[Atelier 22-06 - Protéger et vérifier les paramètres]] #suivi-ssis-v3

#### [[Chapitre 23 - Planifier les packages avec SQL Server Agent|Chapitre 23 — Planifier les packages avec SQL Server Agent]]

- [ ] [[Atelier 23-01 - Vérifier SQL Server Agent]] #suivi-ssis-v3
- [ ] [[Atelier 23-02 - Créer un job désactivé]] #suivi-ssis-v3
- [ ] [[Atelier 23-03 - Configurer une étape du catalogue]] #suivi-ssis-v3
- [ ] [[Atelier 23-04 - Choisir le compte et environnement]] #suivi-ssis-v3
- [ ] [[Atelier 23-05 - Définir un horaire désactivé]] #suivi-ssis-v3
- [ ] [[Atelier 23-06 - Lancer et interpréter le résultat]] #suivi-ssis-v3

#### [[Chapitre 24 - Exploiter et surveiller les exécutions|Chapitre 24 — Exploiter et surveiller les exécutions]]

- [ ] [[Atelier 24-01 - Lire les exécutions SSISDB]] #suivi-ssis-v3
- [ ] [[Atelier 24-02 - Consulter les messages utiles]] #suivi-ssis-v3
- [ ] [[Atelier 24-03 - Rapprocher historique Agent et SSISDB]] #suivi-ssis-v3
- [ ] [[Atelier 24-04 - Vérifier les vingt et une lignes]] #suivi-ssis-v3
- [ ] [[Atelier 24-05 - Diagnostiquer un incident contrôlé]] #suivi-ssis-v3
- [ ] [[Atelier 24-06 - Rédiger la fiche exploitation]] #suivi-ssis-v3

#### [[Chapitre 25 - Rendre les ETL fiables et relançables|Chapitre 25 — Rendre les ETL fiables et relançables]]

- [ ] [[Atelier 25-01 - Cartographier les points de panne]] #suivi-ssis-v3
- [ ] [[Atelier 25-02 - Préparer la table de transit]] #suivi-ssis-v3
- [ ] [[Atelier 25-03 - Isoler chaque tentative]] #suivi-ssis-v3
- [ ] [[Atelier 25-04 - Publier dans une transaction]] #suivi-ssis-v3
- [ ] [[Atelier 25-05 - Tester les checkpoints]] #suivi-ssis-v3
- [ ] [[Atelier 25-06 - Prouver une relance sans doublon]] #suivi-ssis-v3

### 05 - Data Warehouse et pratiques avancées

#### [[Chapitre 26 - Alimenter un entrepôt décisionnel|Chapitre 26 — Alimenter un entrepôt décisionnel]]

- [ ] [[Atelier 26-01 - Définir le grain du fait]] #suivi-ssis-v3
- [ ] [[Atelier 26-02 - Créer le schéma en étoile]] #suivi-ssis-v3
- [ ] [[Atelier 26-03 - Charger la dimension devise]] #suivi-ssis-v3
- [ ] [[Atelier 26-04 - Alimenter dates et canaux]] #suivi-ssis-v3
- [ ] [[Atelier 26-05 - Charger les faits avec Lookup]] #suivi-ssis-v3
- [ ] [[Atelier 26-06 - Prouver les volumes du DW]] #suivi-ssis-v3

#### [[Chapitre 27 - Gérer l’évolution des dimensions|Chapitre 27 — Gérer l’évolution des dimensions]]

- [ ] [[Atelier 27-01 - Classer les attributs SCD]] #suivi-ssis-v3
- [ ] [[Atelier 27-02 - Créer une dimension historisée]] #suivi-ssis-v3
- [ ] [[Atelier 27-03 - Charger une photographie initiale]] #suivi-ssis-v3
- [ ] [[Atelier 27-04 - Appliquer le changement EUR]] #suivi-ssis-v3
- [ ] [[Atelier 27-05 - Résoudre la version des faits]] #suivi-ssis-v3
- [ ] [[Atelier 27-06 - Rejouer sans nouvelle version]] #suivi-ssis-v3

#### [[Chapitre 28 - Optimiser les performances SSIS|Chapitre 28 — Optimiser les performances SSIS]]

- [ ] [[Atelier 28-01 - Mesurer une référence]] #suivi-ssis-v3
- [ ] [[Atelier 28-02 - Réduire les colonnes transférées]] #suivi-ssis-v3
- [ ] [[Atelier 28-03 - Comparer les modes du Lookup]] #suivi-ssis-v3
- [ ] [[Atelier 28-04 - Tester le chargement Fast Load]] #suivi-ssis-v3
- [ ] [[Atelier 28-05 - Observer les buffers et blocages]] #suivi-ssis-v3
- [ ] [[Atelier 28-06 - Justifier une optimisation mesurée]] #suivi-ssis-v3

#### [[Chapitre 29 - Personnaliser et sécuriser les traitements|Chapitre 29 — Personnaliser et sécuriser les traitements]]

- [ ] [[Atelier 29-01 - Recenser les données sensibles]] #suivi-ssis-v3
- [ ] [[Atelier 29-02 - Tester le ProtectionLevel]] #suivi-ssis-v3
- [ ] [[Atelier 29-03 - Paramétrer un secret dans SSISDB]] #suivi-ssis-v3
- [ ] [[Atelier 29-04 - Auditer les droits effectifs]] #suivi-ssis-v3
- [ ] [[Atelier 29-05 - Sécuriser le traitement des chemins]] #suivi-ssis-v3
- [ ] [[Atelier 29-06 - Tester un incident sans divulgation]] #suivi-ssis-v3

#### [[Chapitre 30 - Concevoir une solution ETL complète|Chapitre 30 — Concevoir une solution ETL complète]]

- [ ] [[Atelier 30-01 - Rédiger le contrat du flux]] #suivi-ssis-v3
- [ ] [[Atelier 30-02 - Dessiner les packages de la solution]] #suivi-ssis-v3
- [ ] [[Atelier 30-03 - Orchestrer les dimensions et faits]] #suivi-ssis-v3
- [ ] [[Atelier 30-04 - Valider la dimension historisée]] #suivi-ssis-v3
- [ ] [[Atelier 30-05 - Prouver une reprise après incident]] #suivi-ssis-v3
- [ ] [[Atelier 30-06 - Constituer la recette finale]] #suivi-ssis-v3

## Projets et jalons

- [ ] [[01 - Cartographie d'un pipeline|Fil rouge — Cartographie du pipeline]] #projet-ssis
- [ ] [[02 - Squelette du projet SSIS|Fil rouge — Squelette de projet]] #projet-ssis
- [ ] [[Projet optionnel - Auditer un environnement SSIS|Audit facultatif]] #projet-ssis
- [ ] [[Projet 01 - Importer les données de devises Microsoft]] #projet-ssis
- [ ] [[Projet 02 - Pipeline de nettoyage]] #projet-ssis
- [ ] [[Projet 03 - Import automatisé multi-fichiers]] #projet-ssis
- [ ] [[Projet 04 - ETL industrialisé]] #projet-ssis
- [ ] [[Projet 05 - Alimentation d'un Data Warehouse]] #projet-ssis

> [!warning] Les cases cochées attestent uniquement de ton suivi personnel. Elles ne prouvent pas une exécution effective dans SSIS/SSDT.
