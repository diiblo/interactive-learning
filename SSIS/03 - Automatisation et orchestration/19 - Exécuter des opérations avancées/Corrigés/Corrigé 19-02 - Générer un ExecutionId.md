---
title: "Corrigé 19-02 - Générer un ExecutionId"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-19]
---

# Corrigé 19-02 - Générer un ExecutionId

**Enoncé :** [[Atelier 19-02 - Générer un ExecutionId]] · **Cours :** [[Chapitre 19 - Exécuter des opérations avancées]]

## Démarche attendue

La génération s’effectue **une seule fois** au niveau package, avant les itérations. La création dans Foreach ferait trois exécutions artificiellement distinctes.

## Relecture des étapes

1. Crée `User::ExecutionId` (String) à portée package.
2. Ajoute `SCR_InitialiserExecution` **avant** Foreach.
3. Dans un Script Task C#, ajoute la variable dans `ReadWriteVariables` et attribue `Guid.NewGuid().ToString("D")`.
4. Ajoute un point d’arrêt ou une trace pour relever la valeur avant l’entrée dans Foreach.

## Points de contrôle

**Preuve attendue :** Valeur GUID stable pendant un parcours et renouvelée au prochain lancement.

**Piège à éviter :** Si la variable n’est pas déclarée dans ReadWriteVariables, le script ne peut pas la modifier correctement.

## Si le résultat diffère

Comparer, dans cet ordre, le fichier/dossier réellement utilisé, les paramètres et la portée des variables, les liaisons entre tâches, les droits de connexion et la sortie d’exécution. Ne coche pas l’atelier tant que l’écart n’est pas compris ; un texte de corrigé ne vaut pas exécution.

[[Atelier 19-02 - Générer un ExecutionId|Revenir à l'atelier]] · [[Chapitre 19 - Exécuter des opérations avancées|Cours]].
