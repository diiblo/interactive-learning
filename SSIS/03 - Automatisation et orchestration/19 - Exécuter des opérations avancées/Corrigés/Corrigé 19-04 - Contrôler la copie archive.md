---
title: "Corrigé 19-04 - Contrôler la copie archive"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-19]
---

# Corrigé 19-04 - Contrôler la copie archive

**Enoncé :** [[Atelier 19-04 - Contrôler la copie archive]] · **Cours :** [[Chapitre 19 - Exécuter des opérations avancées]]

## Démarche attendue

Le Script Task compare deux empreintes SHA-256. Une archive présente et identique est acceptée, une archive différente déclenche une erreur.

## Relecture des étapes

1. Exécute d’abord le Data Flow et `SQL_VerifierNombre` sur `taux_lot_A.csv`.
2. Configure `SCR_CopierArchive` avec les deux variables d’entrée nécessaires.
3. Implémente `07 - Ressources/19-21 - Automatisation et déploiement/CSharp/ScriptTask_ArchivageCopie.cs` et lance la copie.
4. Relance sans modifier le contenu, puis modifie **une copie de test** portant le même nom dans Archive et constate l’échec.

## Points de contrôle

**Preuve attendue :** Archive identique à la source, relance idempotente de la copie, collision divergente rejetée.

**Piège à éviter :** Il ne faut pas utiliser `File.Copy(...,true)` pour écraser silencieusement un fichier d’archive.

## Si le résultat diffère

Comparer, dans cet ordre, le fichier/dossier réellement utilisé, les paramètres et la portée des variables, les liaisons entre tâches, les droits de connexion et la sortie d’exécution. Ne coche pas l’atelier tant que l’écart n’est pas compris ; un texte de corrigé ne vaut pas exécution.

[[Atelier 19-04 - Contrôler la copie archive|Revenir à l'atelier]] · [[Chapitre 19 - Exécuter des opérations avancées|Cours]].
