---
title: "Corrigé 19-05 - Ordonner les tâches sans faux succès"
formation: SSIS
suivi_parcours: ssis-v3
type: corrige
tags: [ssis, corrige, chapitre-19]
---

# Corrigé 19-05 - Ordonner les tâches sans faux succès

**Enoncé :** [[Atelier 19-05 - Ordonner les tâches sans faux succès]] · **Cours :** [[Chapitre 19 - Exécuter des opérations avancées]]

## Démarche attendue

Le SQL de journalisation est **la dernière** tâche de la chaîne de succès. `Completion` accepterait l’échec précédent, ce qui fabriquerait une preuve trompeuse.

## Relecture des étapes

1. Trace le Control Flow avant de coder : preflight → purge → reset → Data Flow → contrôle SQL → copie → journal SUCCES.
2. Configure les contraintes `Success` entre toutes les tâches.
3. Vérifie dans le script SQL que `SQL_JournalSucces` n’est jamais branché sur `Completion`.
4. Simule un échec de copie en refusant temporairement l’écriture dans un dossier de test et observe l’absence de nouveau SUCCES.

## Points de contrôle

**Preuve attendue :** Pas de journal SUCCES pour une copie échouée.

**Piège à éviter :** La cible SQL peut déjà contenir des lignes même quand la copie a échoué ; analyser l’état intermédiaire.

## Si le résultat diffère

Comparer, dans cet ordre, le fichier/dossier réellement utilisé, les paramètres et la portée des variables, les liaisons entre tâches, les droits de connexion et la sortie d’exécution. Ne coche pas l’atelier tant que l’écart n’est pas compris ; un texte de corrigé ne vaut pas exécution.

[[Atelier 19-05 - Ordonner les tâches sans faux succès|Revenir à l'atelier]] · [[Chapitre 19 - Exécuter des opérations avancées|Cours]].
