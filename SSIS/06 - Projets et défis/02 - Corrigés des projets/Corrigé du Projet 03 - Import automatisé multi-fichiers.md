---
title: "Corrigé du Projet 03 - Import automatisé multi-fichiers"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-19]
---

# Corrigé du Projet 03 — Import automatisé multi-fichiers

**Exercice :** [[Projet 03 - Import automatisé multi-fichiers]]. Ce corrigé fournit une **architecture de référence** et des critères vérifiables ; il n'affirme pas l'exécution d'un package sur ton PC.

## 1. Orchestration correcte

La tâche de génération d'ID est **avant** le Foreach : elle ne s'exécute qu'une fois par lancement. Foreach File Enumerator pointe vers `Entree`, filtre `taux_lot_*.csv`, récupère les chemins complets et affecte le résultat à `User::FichierCourant` (index 0). Deux variables conservent les dossiers source et archive.

Dans chaque tour de boucle :

```text
Contrôle → Purge ciblée → Remise à zéro → Chargement → Vérification SQL
        → Copie d'archive non destructive → Journal SUCCES
```

La liaison vers le journal est `Success` depuis l'archivage (et non `Completion`). Une erreur de copie ne doit pas être masquée. Les composants du Data Flow convertissent les six colonnes vers les types de `dbo.TauxProjet03` et alimentent le `Row Count`.

## 2. SQL de la solution

`01_extraits_taches_19_21.sql` est découpé en blocs indépendants : copier l'extrait **adapté à chaque tâche** et mapper les paramètres `?` par index. `SQL_VerifierNombre` lance une exception SQL si le compteur est nul ou s'il diffère du nombre stocké pour **le fichier courant**.

Une relance supprime et recharge uniquement les lignes dont `FichierSource` vaut le même chemin complet. La clé `(FichierSource,Ligne)` bloque les doublons pour un même fichier ; elle ne supprime pas la nécessité d'un dépôt stable.

## 3. Scripts de sécurité

`07 - Ressources/19-21 - Automatisation et déploiement/CSharp/ScriptTask_ControleFichier.cs` rejette les chemins hors dossier et les fichiers physiquement vides. `07 - Ressources/19-21 - Automatisation et déploiement/CSharp/ScriptTask_ArchivageCopie.cs` fait une **copie** et compare des empreintes SHA-256. Il ne supprime jamais le source et n'écrase pas une archive divergente.

Important : SQL + système de fichiers n'est **pas** atomique : si la copie échoue après l'import SQL, les lignes peuvent exister sans succès final. Un exploitant doit pouvoir distinguer **chargement partiel** et **traitement validé**.

## 4. Sortie de contrôle attendue

Après exécution réelle avec les seuls trois CSV canoniques, `02_controles_projet03.sql` doit afficher :

| Lot | Lignes |
|---|---:|
| A | 7 |
| B | 8 |
| C | 6 |
| **Total** | **21** |

Le journal du **dernier** `ExecutionId` contient exactement trois `SUCCES`, de nombres `7,8,6`, soit `21`. Une seconde exécution possède un **autre** `ExecutionId`; la table cible reste à `21`, et chaque archive reste identique à sa source. Les scripts SQL de préparation **ne produisent aucune ligne de données** : il faut lancer le package pour observer ces résultats.

## 5. Réactions aux erreurs

- `taux_test_vide.csv` contient une en-tête mais **zéro donnée** : le précontrôle laisse passer ; `SQL_VerifierNombre` doit échouer sur `0`.
- `taux_test_invalide.csv` peut faire échouer la conversion `Ligne` avec `Fail component` : pas de succès final, et le dossier canonique doit rester inchangé.
- Archive de même nom mais contenu différent : copie refusée ; vérifier la discordance **sans écraser**.
- Une erreur de Data Flow peut se propager et faire échouer le conteneur ; ne pas présenter une reprise automatique de tous les fichiers comme acquise.

## 6. Conclusion et suite

Ce projet valide l'import multi-fichiers, la journalisation de succès **contrôlé**, la non-destruction des originaux et la réexécution ciblée. Il ne met pas en place la surveillance générale des événements (`OnError`, chapitre 20), ni le catalogue SSISDB (`chapitre 21`), ni une garantie transactionnelle entre SQL et disque.

[[Projet 03 - Import automatisé multi-fichiers|Retour à l'énoncé]] · [[Chapitre 20 - Surveiller les événements et les erreurs|Suite du parcours]].
