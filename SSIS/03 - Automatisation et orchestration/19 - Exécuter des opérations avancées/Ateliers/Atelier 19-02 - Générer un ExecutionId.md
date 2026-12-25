---
title: "Atelier 19-02 - Générer un ExecutionId"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-19]
---

# Atelier 19-02 - Générer un ExecutionId

**Durée indicative :** 20–35 min · **Cours :** [[Chapitre 19 - Exécuter des opérations avancées]]

## Situation

Un lancement doit posséder un identifiant unique commun aux trois fichiers.

## Manipulations à réaliser

1. Crée `User::ExecutionId` (String) à portée package.
2. Ajoute `SCR_InitialiserExecution` **avant** Foreach.
3. Dans un Script Task C#, ajoute la variable dans `ReadWriteVariables` et attribue `Guid.NewGuid().ToString("D")`.
4. Ajoute un point d’arrêt ou une trace pour relever la valeur avant l’entrée dans Foreach.

## Résultat à produire

Valeur GUID stable pendant un parcours et renouvelée au prochain lancement.

## Critères de validation

- [ ] Manipulation réalisée dans Visual Studio/SSDT ou SSMS, ou limite d’environnement documentée.
- [ ] Preuve conservée (résultat SQL, journal SSIS, fichier, capture ou rapport de déploiement).
- [ ] Je peux expliquer le résultat et les risques d'une relance.

**Ne consulte le corrigé qu'après tentative :** [[Corrigé 19-02 - Générer un ExecutionId]] · [[Chapitre 19 - Exécuter des opérations avancées|Retour au cours]].
