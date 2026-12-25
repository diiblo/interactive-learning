---
title: "Atelier 19-05 - Ordonner les tâches sans faux succès"
formation: SSIS
suivi_parcours: ssis-v3
type: atelier
tags: [ssis, atelier, chapitre-19]
---

# Atelier 19-05 - Ordonner les tâches sans faux succès

**Durée indicative :** 20–35 min · **Cours :** [[Chapitre 19 - Exécuter des opérations avancées]]

## Situation

Le journal SUCCES doit prouver contrôle SQL **et** archivage.

## Manipulations à réaliser

1. Trace le Control Flow avant de coder : preflight → purge → reset → Data Flow → contrôle SQL → copie → journal SUCCES.
2. Configure les contraintes `Success` entre toutes les tâches.
3. Vérifie dans le script SQL que `SQL_JournalSucces` n’est jamais branché sur `Completion`.
4. Simule un échec de copie en refusant temporairement l’écriture dans un dossier de test et observe l’absence de nouveau SUCCES.

## Résultat à produire

Pas de journal SUCCES pour une copie échouée.

## Critères de validation

- [ ] Manipulation réalisée dans Visual Studio/SSDT ou SSMS, ou limite d’environnement documentée.
- [ ] Preuve conservée (résultat SQL, journal SSIS, fichier, capture ou rapport de déploiement).
- [ ] Je peux expliquer le résultat et les risques d'une relance.

**Ne consulte le corrigé qu'après tentative :** [[Corrigé 19-05 - Ordonner les tâches sans faux succès]] · [[Chapitre 19 - Exécuter des opérations avancées|Retour au cours]].
